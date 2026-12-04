/**
 * Checks a finished `dist/` for the things article PRs keep breaking:
 * KaTeX errors, unrendered Mermaid, phone overflow, and slug renames.
 *
 * Run after `npm run build`. On a pull request the rename guard diffs
 * `github.event.pull_request.base.sha...HEAD`. That sha is the base commit
 * GitHub merged, including when the checkout is the synthetic merge commit.
 * A branch ref can point somewhere else and then the diff walks back through
 * renames that already landed on the base. A push inspects only non-merge
 * commits in that push which are not already on another remote, so merging
 * the base does not recount its renames. A branch, title, or label containing
 * `url-migration` skips the rename check.
 */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const contentRoot = path.join(root, 'src', 'content');

const FIXED_PAGES = ['/knowledge/how-to-read-this-notebook', '/knowledge/supervised-learning-problem'];
const SAMPLE_COUNT = 2;
const VIEWPORT = { width: 390, height: 844 };

const failures = [];
const lines = [];

function note(text) {
  lines.push(text);
  console.log(text);
}

function fail(rule, text) {
  failures.push({ rule, text });
  note(`FAIL  ${rule}: ${text}`);
}

function git(args, cwd = root) {
  return spawnSync('git', args, { cwd, encoding: 'utf8' });
}

function walkHtml(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const file = path.join(dir, name);
    const stat = statSync(file);
    if (stat.isDirectory()) walkHtml(file, out);
    else if (name.endsWith('.html')) out.push(file);
  }
  return out;
}

function snippet(html, index) {
  const start = Math.max(0, index - 60);
  const slice = html.slice(start, index + 100).replace(/\s+/g, ' ').trim();
  return slice.length > 160 ? `${slice.slice(0, 157)}…` : slice;
}

function relHtml(file) {
  return path.relative(dist, file);
}

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match ? match[1] : '';
}

function slugValue(text) {
  const line = frontmatter(text).match(/^slug:\s*(.+?)\s*$/m);
  return line ? line[1].replace(/^['"]|['"]$/g, '') : null;
}

function isArticle(file) {
  return /^src\/content\/(?:notes|guides)\/(?!_).+\.mdx?$/.test(file.replaceAll('\\', '/'));
}

function articlePath(file) {
  const normalized = file.replaceAll('\\', '/');
  const note = normalized.match(/^src\/content\/notes\/(.+)\.mdx?$/);
  if (note) return `/knowledge/${note[1]}`;
  const guide = normalized.match(/^src\/content\/guides\/(.+)\.mdx?$/);
  if (guide) return `/guides/${guide[1]}`;
  return null;
}

function htmlForArticle(urlPath) {
  return path.join(dist, `${urlPath.slice(1)}.html`);
}

function countMermaidFences(text) {
  return [...text.matchAll(/^```mermaid\s*$/gm)].length;
}

function codeRegions(html) {
  const regions = [];
  const pattern = /<pre\b[^>]*>[\s\S]*?<\/pre>|<code\b[^>]*>[\s\S]*?<\/code>/gi;
  for (const match of html.matchAll(pattern)) regions.push(match[0]);
  return regions;
}

function readEvent() {
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath || !existsSync(eventPath)) return null;
  try {
    return JSON.parse(readFileSync(eventPath, 'utf8'));
  } catch {
    return null;
  }
}

function commitExists(sha) {
  return git(['cat-file', '-e', `${sha}^{commit}`]).status === 0;
}

function resolveBaseSha() {
  const event = readEvent();
  const prBase = event?.pull_request?.base;
  const prSha = prBase?.sha;
  if (typeof prSha === 'string' && /^[0-9a-f]{7,40}$/i.test(prSha)) {
    if (!commitExists(prSha) && prBase.ref) git(['fetch', '--no-tags', 'origin', prBase.ref]);
    if (commitExists(prSha)) return { sha: prSha, why: 'pull_request.base.sha' };
    fail('renames', `PR base commit ${prSha} is not in this checkout`);
    return null;
  }

  const name = process.env.GITHUB_BASE_REF;
  if (name) {
    const ref = `origin/${name}`;
    if (git(['rev-parse', '--verify', '--quiet', ref]).status !== 0) git(['fetch', '--no-tags', 'origin', name]);
    const resolved = git(['rev-parse', '--verify', '--quiet', ref]);
    if (resolved.status === 0) return { sha: resolved.stdout.trim(), why: ref };
    fail('renames', `Could not resolve ${ref}. ${resolved.stderr.trim()}`);
  }
  return null;
}

function diffNameStatus(range) {
  const result = git(['diff', '--name-status', '-M', range]);
  if (result.status !== 0) {
    fail('renames', `git diff ${range} failed. ${result.stderr.trim()}`);
    return [];
  }
  return result.stdout.split('\n').filter(Boolean);
}

function parseStatus(line) {
  const parts = line.split('\t');
  const status = parts[0] ?? '';
  if (status.startsWith('R') || status.startsWith('C')) {
    return { kind: status[0], from: parts[1], to: parts[2] };
  }
  return { kind: status, from: parts[1], to: parts[1] };
}

function skipRenames() {
  const branch = process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || '';
  if (/url-migration/i.test(branch)) return `branch ${branch}`;
  const local = git(['rev-parse', '--abbrev-ref', 'HEAD']);
  if (local.status === 0 && /url-migration/i.test(local.stdout.trim())) {
    return `branch ${local.stdout.trim()}`;
  }
  const eventPath = process.env.GITHUB_EVENT_PATH;
  if (!eventPath || !existsSync(eventPath)) return null;
  let event;
  try {
    event = JSON.parse(readFileSync(eventPath, 'utf8'));
  } catch {
    return null;
  }
  const pull = event.pull_request;
  if (!pull) return null;
  if (/url-migration/i.test(pull.title ?? '')) return 'PR title';
  const labels = Array.isArray(pull.labels) ? pull.labels : [];
  if (labels.some((label) => /url-migration/i.test(typeof label === 'string' ? label : (label.name ?? '')))) {
    return 'url-migration label';
  }
  return null;
}

function showFile(spec) {
  const result = git(['show', spec]);
  return result.status === 0 ? result.stdout : null;
}

function checkKatex(files) {
  let hits = 0;
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    const classAt = html.search(/class="[^"]*\bkatex-error\b/);
    const parseAt = html.indexOf('ParseError');
    if (classAt === -1 && parseAt === -1) continue;
    hits += 1;
    const at = classAt === -1 ? parseAt : classAt;
    fail('katex', `${relHtml(file)} — ${snippet(html, at)}`);
  }
  if (hits === 0) note(`pass  katex: no katex-error or ParseError in ${files.length} HTML files`);
}

function checkMermaid(files) {
  let unrendered = 0;
  for (const file of files) {
    const html = readFileSync(file, 'utf8');
    if (/<pre\b[^>]*class="[^"]*\bmermaid\b/.test(html) || html.includes('language-mermaid')) {
      unrendered += 1;
      const at = html.search(/language-mermaid|<pre\b[^>]*class="[^"]*\bmermaid\b/);
      fail('mermaid', `${relHtml(file)} still has a mermaid code block — ${snippet(html, Math.max(0, at))}`);
      continue;
    }
    for (const region of codeRegions(html)) {
      if (/\bgraph\s+TD\b|\bflowchart\b|\bsequenceDiagram\b/.test(region)) {
        unrendered += 1;
        fail('mermaid', `${relHtml(file)} has a diagram source left inside code — ${snippet(region, 0)}`);
        break;
      }
    }
  }

  let fences = 0;
  let pages = 0;
  for (const collection of ['notes', 'guides']) {
    const dir = path.join(contentRoot, collection);
    if (!existsSync(dir)) continue;
    for (const file of walkSources(dir)) {
      const text = readFileSync(file, 'utf8');
      const count = countMermaidFences(text);
      if (count === 0) continue;
      fences += count;
      const urlPath = articlePath(path.relative(root, file));
      if (!urlPath) continue;
      const built = htmlForArticle(urlPath);
      if (!existsSync(built)) {
        note(`note  mermaid: ${path.relative(root, file)} is not in dist (draft or unpublished)`);
        continue;
      }
      pages += 1;
      const html = readFileSync(built, 'utf8');
      const svgs = [...html.matchAll(/<svg\b[^>]*\bid="mermaid-/g)].length;
      if (svgs < count) {
        fail(
          'mermaid',
          `${path.relative(root, file)} has ${count} mermaid fence(s) but ${relHtml(built)} has ${svgs} inline mermaid svg(s)`,
        );
      }
    }
  }
  if (unrendered === 0 && !failures.some((item) => item.rule === 'mermaid')) {
    note(`pass  mermaid: ${fences} source fence(s) on ${pages} built page(s), no unrendered blocks`);
  }
}

function walkSources(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name.startsWith('_')) continue;
    const file = path.join(dir, name);
    if (statSync(file).isDirectory()) walkSources(file, out);
    else if (name.endsWith('.md') || name.endsWith('.mdx')) out.push(file);
  }
  return out;
}

function fileExt(file) {
  if (file.endsWith('.mdx')) return '.mdx';
  if (file.endsWith('.md')) return '.md';
  return '';
}

/** .md and .mdx of one note or guide are the same public article. */
function sameArticleDifferentExt(from, to) {
  if (!from || !to || !isArticle(from) || !isArticle(to)) return false;
  const left = articlePath(from);
  const right = articlePath(to);
  const leftExt = fileExt(from);
  const rightExt = fileExt(to);
  return Boolean(left && left === right && leftExt && rightExt && leftExt !== rightExt);
}

function slugProblem(from, to, readOld, readNew) {
  const before = slugValue(readOld(from) ?? '');
  const after = slugValue(readNew(to) ?? '');
  if (before === after) return null;
  return `slug changed in ${to}: ${before ?? '(none)'} -> ${after ?? '(none)'}`;
}

/**
 * @param {{ kind: string, from: string, to: string }[]} entries
 * @param {(file: string) => string | null} readOld
 * @param {(file: string) => string | null} readNew
 */
function classifyArticleChanges(entries, readOld, readNew) {
  const problems = [];
  const deletes = [];
  const adds = [];
  for (const entry of entries) {
    const from = entry.from ?? '';
    const to = entry.to || entry.from || '';
    if (entry.kind.startsWith('R') || entry.kind.startsWith('C')) {
      if (!isArticle(from) && !isArticle(to)) continue;
      if (sameArticleDifferentExt(from, to)) {
        const slug = slugProblem(from, to, readOld, readNew);
        if (slug) problems.push(slug);
      } else {
        problems.push(`rename ${from} -> ${to}`);
      }
    } else if (entry.kind === 'D' && isArticle(from)) {
      deletes.push(entry);
    } else if (entry.kind === 'A' && isArticle(to)) {
      adds.push(entry);
    } else if (entry.kind === 'M' && isArticle(to)) {
      const slug = slugProblem(to, to, readOld, readNew);
      if (slug) problems.push(slug);
    }
  }
  const used = new Set();
  for (const entry of deletes) {
    const match = adds.find((add, index) => !used.has(index) && sameArticleDifferentExt(entry.from, add.to));
    if (!match) {
      problems.push(`delete ${entry.from}`);
      continue;
    }
    used.add(adds.indexOf(match));
    const slug = slugProblem(entry.from, match.to, readOld, readNew);
    if (slug) problems.push(slug);
  }
  return problems;
}

function changedArticlePages(baseSha) {
  const files = new Set();
  const ranges = baseSha ? [`${baseSha}...HEAD`, 'HEAD'] : ['HEAD'];
  for (const range of ranges) {
    for (const line of diffNameStatus(range)) {
      const parsed = parseStatus(line);
      if (sameArticleDifferentExt(parsed.from, parsed.to) && parsed.kind.startsWith('R')) {
        files.add(parsed.to);
        continue;
      }
      const candidate = parsed.to || parsed.from;
      if (candidate && isArticle(candidate) && (parsed.kind === 'M' || parsed.kind === 'A' || parsed.kind.startsWith('R'))) {
        files.add(candidate);
      }
    }
  }
  const urls = [...files].map(articlePath).filter(Boolean).sort();
  if (urls.length === 0) return { urls: FIXED_PAGES, why: 'no article source changed; using 2 fixed pages' };
  const sample = urls.slice(0, SAMPLE_COUNT);
  return { urls: sample, why: `${urls.length} article source(s) changed; sampling ${sample.length}` };
}

function reportRenameProblems(problems) {
  const unique = [...new Set(problems)];
  const shown = unique.slice(0, 25);
  for (const problem of shown) fail('renames', problem);
  if (unique.length > shown.length) {
    fail('renames', `and ${unique.length - shown.length} more article rename, delete, or slug changes`);
  }
  return unique.length;
}

function otherOriginRefs(cwd, branchName) {
  const listed = git(['for-each-ref', '--format=%(refname)', 'refs/remotes/origin'], cwd);
  if (listed.status !== 0) return [];
  const self = branchName ? `refs/remotes/origin/${branchName}` : '';
  return listed.stdout
    .split('\n')
    .map((line) => line.trim())
    .filter((ref) => ref && ref !== self);
}

function parseCommitLog(text) {
  const commits = [];
  let current = null;
  for (const line of text.split('\n')) {
    const trimmed = line.trim();
    if (/^[0-9a-f]{40}$/.test(trimmed)) {
      current = { sha: trimmed, entries: [] };
      commits.push(current);
      continue;
    }
    if (!trimmed || !current) continue;
    current.entries.push(parseStatus(line));
  }
  return commits;
}

/** Non-merge commits in this push that no other remote already has. */
function authoredCommits(cwd, { before, branchName, head = 'HEAD' }) {
  const others = otherOriginRefs(cwd, branchName);
  const args = ['log', '--no-merges', '--name-status', '-M', '--format=%H'];
  if (before) args.push(`${before}..${head}`);
  else args.push(head);
  if (others.length > 0) args.push('--not', ...others);
  const result = git(args, cwd);
  if (result.status !== 0) return { error: result.stderr.trim() || result.stdout.trim(), commits: [] };
  return { error: null, commits: parseCommitLog(result.stdout) };
}

function problemsForCommits(cwd, commits) {
  const problems = [];
  for (const commit of commits) {
    const readOld = (file) => {
      const shown = git(['show', `${commit.sha}^:${file}`], cwd);
      return shown.status === 0 ? shown.stdout : null;
    };
    const readNew = (file) => {
      const shown = git(['show', `${commit.sha}:${file}`], cwd);
      return shown.status === 0 ? shown.stdout : null;
    };
    problems.push(...classifyArticleChanges(commit.entries, readOld, readNew));
  }
  return problems;
}

function isPushEvent() {
  if (process.env.GITHUB_EVENT_NAME === 'push') return true;
  const event = readEvent();
  return Boolean(event && !event.pull_request && typeof event.before === 'string');
}

/** A missing or all-zero previous tip means this push has no reachable left bound. */
function choosePushBefore(before, exists) {
  if (typeof before !== 'string' || /^0+$/.test(before)) return { before: null, why: 'new branch' };
  if (!/^[0-9a-f]{40}$/i.test(before) || !exists) {
    return {
      before: null,
      why: `previous tip ${String(before).slice(0, 12)} is not in this checkout; using commits not on other remotes`,
    };
  }
  return { before, why: `since ${before.slice(0, 12)}` };
}

function pushBefore() {
  const before = readEvent()?.before;
  const exists = typeof before === 'string' && /^[0-9a-f]{40}$/i.test(before) && commitExists(before);
  return choosePushBefore(before, exists);
}

function branchRefName() {
  return process.env.GITHUB_REF_NAME || process.env.GITHUB_HEAD_REF || '';
}

function problemsForRange(cwd, range, oldRev) {
  const entries = diffNameStatus(range).map(parseStatus);
  const readOld = (file) => showFile(`${oldRev}:${file}`);
  const readNew = (file) => {
    if (oldRev === 'HEAD') {
      const current = path.join(cwd, file);
      if (existsSync(current)) return readFileSync(current, 'utf8');
    }
    return showFile(`HEAD:${file}`);
  };
  return classifyArticleChanges(entries, readOld, readNew);
}

function finishRenames(problems) {
  const count = reportRenameProblems(problems);
  if (count === 0 && !failures.some((item) => item.rule === 'renames')) {
    note('pass  renames: no article rename, delete, or slug change');
  }
}

function checkRenames(base) {
  const reason = skipRenames();
  if (reason) {
    note(`pass  renames: skipped (${reason} marks a URL migration)`);
    return;
  }
  const problems = [];
  if (base) {
    note(`note  renames: diff ${base.sha.slice(0, 12)}...HEAD (${base.why})`);
    problems.push(...problemsForRange(root, `${base.sha}...HEAD`, base.sha));
  } else if (isPushEvent()) {
    const prior = pushBefore();
    if (prior.error) {
      fail('renames', prior.error);
      return;
    }
    const branchName = branchRefName();
    const found = authoredCommits(root, { before: prior.before, branchName });
    if (found.error) {
      fail('renames', `git log failed. ${found.error}`);
      return;
    }
    note(
      `note  renames: ${found.commits.length} commit(s) authored on this push (${prior.why}), excluding other remotes`,
    );
    problems.push(...problemsForCommits(root, found.commits));
  } else {
    note('note  renames: no pull request base sha; comparing uncommitted changes only');
  }
  problems.push(...problemsForRange(root, 'HEAD', 'HEAD'));
  finishRenames(problems);
}

function runSelfCheck() {
  const plain = '---\ntitle: A note\n---\n\nBody.\n';
  const slugged = '---\ntitle: A note\nslug: other\n---\n\nBody.\n';
  const md = 'src/content/notes/a-note.md';
  const mdx = 'src/content/notes/a-note.mdx';
  const other = 'src/content/notes/another-note.md';
  const errors = [];
  const check = (name, entries, files, want) => {
    const read = (file) => files[file] ?? '';
    const problems = classifyArticleChanges(entries, (file) => read(`old:${file}`), (file) => read(`new:${file}`));
    const ok = want === null ? problems.length === 0 : problems.some((problem) => problem.includes(want));
    if (!ok) errors.push(`${name}: ${problems.join('; ') || 'passed'}`);
  };
  const same = { [`old:${md}`]: plain, [`new:${mdx}`]: plain };
  check('md-to-mdx rename passes', [{ kind: 'R100', from: md, to: mdx }], same, null);
  check(
    'md-to-mdx rename with slug fails',
    [{ kind: 'R100', from: md, to: mdx }],
    { [`old:${md}`]: plain, [`new:${mdx}`]: slugged },
    'slug changed',
  );
  check(
    'delete plus add of the other extension passes',
    [
      { kind: 'D', from: md, to: md },
      { kind: 'A', from: mdx, to: mdx },
    ],
    same,
    null,
  );
  check('delete alone fails', [{ kind: 'D', from: md, to: md }], { [`old:${md}`]: plain }, 'delete');
  const orphan = '91917bd9526e77c95a487c35f626882e6c0e2cc8';
  const dropped = choosePushBefore(orphan, false);
  if (dropped.before !== null) errors.push('missing push before should be treated as a new branch');
  const zeros = choosePushBefore('0'.repeat(40), false);
  if (zeros.before !== null || zeros.why !== 'new branch') errors.push('all-zero push before should be a new branch');
  const kept = choosePushBefore(orphan, true);
  if (kept.before !== orphan) errors.push('reachable push before should be kept');
  check(
    'public path rename fails',
    [{ kind: 'R100', from: md, to: other }],
    { [`old:${md}`]: plain, [`new:${other}`]: plain },
    'rename',
  );
  errors.push(...pushHistorySelfCheck());
  return errors;
}

function runGit(dir, args) {
  const result = spawnSync('git', ['-c', 'user.email=check@example.com', '-c', 'user.name=check', ...args], {
    cwd: dir,
    encoding: 'utf8',
  });
  if (result.status !== 0) throw new Error(result.stderr || result.stdout || `git ${args[0]} failed`);
  return result.stdout.trim();
}

/** A push that merges another remote's renames must pass; a rename made on this branch must fail. */
function pushHistorySelfCheck() {
  const dir = mkdtempSync(path.join(tmpdir(), 'check-build-'));
  const errors = [];
  try {
    const noteDir = path.join(dir, 'src', 'content', 'notes');
    mkdirSync(noteDir, { recursive: true });
    const body = '---\ntitle: T\n---\n\nBody.\n';
    writeFileSync(path.join(noteDir, 'moved.md'), body);
    writeFileSync(path.join(noteDir, 'keep.md'), body);
    runGit(dir, ['init', '-b', 'feature']);
    runGit(dir, ['add', '.']);
    runGit(dir, ['commit', '-m', 'start']);
    runGit(dir, ['checkout', '-b', 'migration']);
    runGit(dir, ['mv', 'src/content/notes/moved.md', 'src/content/notes/relocated.md']);
    runGit(dir, ['commit', '-m', 'rename on the base']);
    runGit(dir, ['update-ref', 'refs/remotes/origin/migration', 'HEAD']);
    runGit(dir, ['checkout', 'feature']);
    writeFileSync(path.join(noteDir, 'keep.md'), `${body}\nEdited.\n`);
    runGit(dir, ['add', '.']);
    runGit(dir, ['commit', '-m', 'edit on the branch']);
    const before = runGit(dir, ['rev-parse', 'HEAD']);
    runGit(dir, ['merge', 'migration', '-m', 'merge the base']);
    const merged = authoredCommits(dir, { before, branchName: 'feature' });
    const mergedProblems = merged.error ? [merged.error] : problemsForCommits(dir, merged.commits);
    if (mergedProblems.length > 0) {
      errors.push(`push merge of a renamed base should pass: ${mergedProblems.join('; ')}`);
    }
    const fresh = authoredCommits(dir, { before: null, branchName: 'feature' });
    const freshProblems = fresh.error ? [fresh.error] : problemsForCommits(dir, fresh.commits);
    if (freshProblems.length > 0) {
      errors.push(`new branch that only merged remote renames should pass: ${freshProblems.join('; ')}`);
    }
    runGit(dir, ['mv', 'src/content/notes/keep.md', 'src/content/notes/kept.md']);
    runGit(dir, ['commit', '-m', 'rename on this branch']);
    const own = authoredCommits(dir, { before, branchName: 'feature' });
    const ownProblems = own.error ? [] : problemsForCommits(dir, own.commits);
    if (own.error || !ownProblems.some((problem) => problem.includes('rename'))) {
      errors.push(`push of this branch's own rename should fail: ${own.error || ownProblems.join('; ') || 'passed'}`);
    }
  } catch (error) {
    errors.push(`push history self-check: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return errors;
}

function serve(directory) {
  return new Promise((resolve, reject) => {
    const server = createServer((request, response) => {
      const url = new URL(request.url ?? '/', 'http://127.0.0.1');
      let rel = decodeURIComponent(url.pathname);
      if (rel.includes('\0')) {
        response.writeHead(400);
        response.end();
        return;
      }
      const candidates = [];
      if (rel.endsWith('/')) candidates.push(path.join(rel, 'index.html'));
      candidates.push(rel);
      if (!path.extname(rel)) candidates.push(`${rel}.html`);
      let file = null;
      for (const candidate of candidates) {
        const resolved = path.resolve(directory, `.${candidate}`);
        if (!resolved.startsWith(directory + path.sep) && resolved !== directory) continue;
        if (existsSync(resolved) && statSync(resolved).isFile()) {
          file = resolved;
          break;
        }
      }
      if (!file) {
        response.writeHead(404);
        response.end('not found');
        return;
      }
      const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
      response.writeHead(200, { 'Content-Type': types[path.extname(file)] ?? 'application/octet-stream' });
      response.end(readFileSync(file));
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
    server.on('error', reject);
  });
}

async function checkOverflow(pages) {
  note(`note  overflow: ${pages.why}: ${pages.urls.join(', ')}`);
  const server = await serve(dist);
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({ viewport: VIEWPORT });
    for (const urlPath of pages.urls) {
      const target = `http://127.0.0.1:${port}${urlPath}`;
      const response = await page.goto(target, { waitUntil: 'load' });
      if (!response || response.status() >= 400) {
        fail('overflow', `${urlPath} returned ${response ? response.status() : 'no response'}`);
        continue;
      }
      const report = await page.evaluate(() => {
        const scrolling = document.scrollingElement;
        const viewportWidth = document.documentElement.clientWidth;
        const clipped = (el) => {
          for (let node = el.parentElement; node; node = node.parentElement) {
            const overflow = getComputedStyle(node).overflowX;
            if (overflow === 'auto' || overflow === 'scroll' || overflow === 'hidden' || overflow === 'clip') {
              return true;
            }
          }
          return false;
        };
        const offenders = [];
        for (const el of document.body.querySelectorAll('*')) {
          if (clipped(el)) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width > viewportWidth + 1 && rect.right > viewportWidth + 1) {
            offenders.push({
              tag: el.tagName.toLowerCase(),
              id: el.id,
              className: String(el.className).slice(0, 80),
              width: Math.round(rect.width),
            });
            if (offenders.length === 8) break;
          }
        }
        return {
          scrollWidth: scrolling ? scrolling.scrollWidth : 0,
          clientWidth: scrolling ? scrolling.clientWidth : viewportWidth,
          offenders,
        };
      });
      const overflow = report.scrollWidth > report.clientWidth + 1;
      if (!overflow && report.offenders.length === 0) {
        note(`pass  overflow: ${urlPath} at ${VIEWPORT.width}px (${report.scrollWidth} <= ${report.clientWidth})`);
        continue;
      }
      const wide = report.offenders
        .map((el) => `${el.tag}${el.id ? `#${el.id}` : ''}${el.className ? `.${el.className.split(/\s+/).slice(0, 2).join('.')}` : ''} ${el.width}px`)
        .join('; ');
      fail(
        'overflow',
        `${urlPath} scrollWidth ${report.scrollWidth} clientWidth ${report.clientWidth}${wide ? ` — ${wide}` : ''}`,
      );
    }
  } finally {
    await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

function writeSummary() {
  const status = failures.length === 0 ? 'pass' : 'fail';
  const body = [`### check:build: ${status}`, '', ...lines.map((line) => `- ${line}`), ''].join('\n');
  const summary = process.env.GITHUB_STEP_SUMMARY;
  if (summary) appendFileSync(summary, `${body}\n`);
}

async function main() {
  const started = Date.now();
  const selfErrors = runSelfCheck();
  if (selfErrors.length > 0) {
    for (const error of selfErrors) fail('self-check', error);
    note('FAIL self-check');
    writeSummary();
    process.exit(1);
  }
  if (process.argv.includes('--self-check')) {
    note('PASS self-check');
    writeSummary();
    process.exit(0);
  }
  if (!existsSync(dist)) {
    fail('build', 'dist/ is missing. Run npm run build first.');
    writeSummary();
    process.exit(1);
  }
  const files = walkHtml(dist);
  checkKatex(files);
  checkMermaid(files);
  const base = resolveBaseSha();
  checkRenames(base);
  try {
    await checkOverflow(changedArticlePages(base?.sha ?? null));
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    fail('overflow', message);
  }
  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  note(`${failures.length === 0 ? 'PASS' : 'FAIL'} check:build in ${seconds}s`);
  writeSummary();
  process.exit(failures.length === 0 ? 0 : 1);
}

await main();
