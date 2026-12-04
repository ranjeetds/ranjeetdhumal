/**
 * Checks a finished `dist/` for the things article PRs keep breaking:
 * KaTeX errors, unrendered Mermaid, phone overflow, and slug renames.
 *
 * Run after `npm run build`. In CI the base is `origin/$GITHUB_BASE_REF`
 * (the checkout uses fetch-depth 0). A branch, title, or label containing
 * `url-migration` skips the rename check.
 */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { appendFileSync, existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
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

function git(args) {
  return spawnSync('git', args, { cwd: root, encoding: 'utf8' });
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

function ensureBaseRef() {
  const name = process.env.GITHUB_BASE_REF;
  if (!name) return null;
  const ref = `origin/${name}`;
  if (git(['rev-parse', '--verify', '--quiet', ref]).status === 0) return ref;
  const fetched = git(['fetch', '--no-tags', 'origin', name]);
  if (fetched.status !== 0 || git(['rev-parse', '--verify', '--quiet', ref]).status !== 0) {
    fail('renames', `Could not resolve ${ref}. ${fetched.stderr.trim()}`);
    return null;
  }
  return ref;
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

function mergeFirstParent() {
  // pull_request checks out GitHub's test merge. Its first parent is the
  // tree that was merged into. origin/$GITHUB_BASE_REF can be a different
  // commit (a stack merge, or an older tip), and the three-dot diff then
  // includes every URL-migration rename.
  const second = git(['rev-parse', '--verify', '-q', 'HEAD^2']);
  return second.status === 0 ? 'HEAD^1' : null;
}

function diffRanges(base) {
  const parent = mergeFirstParent();
  if (parent) return [parent, 'HEAD'];
  if (base) return [`${base}...HEAD`, 'HEAD'];
  return ['HEAD'];
}

function changedArticlePages(base) {
  const files = new Set();
  const ranges = diffRanges(base);
  for (const range of ranges) {
    for (const line of diffNameStatus(range)) {
      const parsed = parseStatus(line);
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

function checkRenames(base) {
  const reason = skipRenames();
  if (reason) {
    note(`pass  renames: skipped (${reason} marks a URL migration)`);
    return;
  }
  const parent = mergeFirstParent();
  if (parent) {
    note('note  renames: HEAD is a merge, so the comparison is against its first parent');
  } else if (!base && !process.env.GITHUB_BASE_REF) {
    note('note  renames: GITHUB_BASE_REF is unset, so only uncommitted changes are compared');
  }
  const ranges = diffRanges(base);
  let problems = 0;
  const seen = new Set();
  for (const range of ranges) {
    for (const line of diffNameStatus(range)) {
      if (seen.has(line)) continue;
      seen.add(line);
      const parsed = parseStatus(line);
      const paths = [parsed.from, parsed.to].filter(Boolean);
      if (!paths.some(isArticle)) continue;
      if (parsed.kind.startsWith('R') || parsed.kind.startsWith('C')) {
        problems += 1;
        fail('renames', `rename ${parsed.from} -> ${parsed.to}`);
      } else if (parsed.kind === 'D') {
        problems += 1;
        fail('renames', `delete ${parsed.from}`);
      } else if (parsed.kind === 'M' && parsed.to) {
        const beforeRev = range === 'HEAD' ? 'HEAD' : range.endsWith('...HEAD') && base ? base : range;
        const oldText = showFile(`${beforeRev}:${parsed.to}`);
        const current = path.join(root, parsed.to);
        const newText =
          range === 'HEAD' && existsSync(current) ? readFileSync(current, 'utf8') : showFile(`HEAD:${parsed.to}`);
        if (oldText === null || newText === null) continue;
        const before = slugValue(oldText);
        const after = slugValue(newText);
        if (before !== after) {
          problems += 1;
          fail('renames', `slug changed in ${parsed.to}: ${before ?? '(none)'} -> ${after ?? '(none)'}`);
        }
      }
    }
  }
  if (problems === 0) note('pass  renames: no article rename, delete, or slug change');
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
  if (!existsSync(dist)) {
    fail('build', 'dist/ is missing. Run npm run build first.');
    writeSummary();
    process.exit(1);
  }
  const files = walkHtml(dist);
  checkKatex(files);
  checkMermaid(files);
  const base = ensureBaseRef();
  checkRenames(base);
  try {
    await checkOverflow(changedArticlePages(base));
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
