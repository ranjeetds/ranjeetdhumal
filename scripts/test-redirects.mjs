/**
 * Checks the URL migration against the built site.
 * Run after `npm run build`. Cloudflare Workers static assets read dist/_redirects.
 * A rule with no status code is a 302, so every rule must end with 301.
 * Rules are exact static paths (no splats, no placeholders), under the
 * platform limits of 2,000 static rules and 100 dynamic rules.
 * A dynamic rule, if one is ever added, has to follow every static rule.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const errors = [];

function fail(message) {
  errors.push(message);
}

/**
 * @param {string} text
 * @returns {{ errors: string[], rules: { line: number, from: string, to: string, dynamic: boolean }[] }}
 */
export function ruleErrors(text) {
  const found = [];
  const rules = [];
  let seenDynamic = false;
  const lines = text.split('\n');
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index].trim();
    if (!line || line.startsWith('#')) continue;
    const parts = line.split(/\s+/);
    const dynamic = parts.some((part) => part.includes('*') || part.includes(':'));
    if (!dynamic && seenDynamic) {
      found.push(`line ${index + 1}: static rules must come before dynamic rules`);
    }
    if (dynamic) seenDynamic = true;
    if (parts.length !== 3 || parts[2] !== '301') {
      found.push(
        `line ${index + 1}: every redirect rule must end with an explicit 301 (Cloudflare defaults to 302)`,
      );
    }
    if (parts.some((part) => part.includes('*'))) {
      found.push(`line ${index + 1}: splats are not allowed; use an exact static path`);
    }
    if (parts.slice(0, 2).some((part) => part.includes(':'))) {
      found.push(`line ${index + 1}: placeholders make a dynamic rule; this migration uses exact paths only`);
    }
    rules.push({
      line: index + 1,
      from: parts[0] ?? '',
      to: parts[1] ?? '',
      dynamic,
    });
  }
  const staticCount = rules.filter((rule) => !rule.dynamic).length;
  const dynamicCount = rules.length - staticCount;
  if (staticCount > 2000) found.push(`${staticCount} static rules exceed the 2,000 limit`);
  if (dynamicCount > 100) found.push(`${dynamicCount} dynamic rules exceed the 100 limit`);
  return { errors: found, rules };
}

function assertSelfCheck() {
  const missing = ruleErrors('/old /new\n/a /b 302\n');
  if (!missing.errors.some((error) => error.includes('explicit 301'))) {
    throw new Error('test:redirects did not fail a rule that omits 301');
  }
  const splat = ruleErrors('/old/* /new/:splat 301\n');
  if (!splat.errors.some((error) => error.includes('splat') || error.includes('placeholder'))) {
    throw new Error('test:redirects did not fail a splat');
  }
  const order = ruleErrors('/dyn/:id /elsewhere/:id 301\n/static /dest 301\n');
  if (!order.errors.some((error) => error.includes('static rules must come before'))) {
    throw new Error('test:redirects did not fail a static rule placed after a dynamic rule');
  }
}

function walk(dir, acc = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path, acc);
    else acc.push(path);
  }
  return acc;
}

function containsPath(text, urlPath) {
  const escaped = urlPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`${escaped}(?![A-Za-z0-9-])`).test(text);
}

function htmlPath(urlPath) {
  const slug = urlPath.replace(/^\//, '');
  return join(root, 'dist', `${slug}.html`);
}

assertSelfCheck();

const map = JSON.parse(readFileSync(join(root, 'scripts/url-map.json'), 'utf8'));
const redirectsPath = join(root, 'public/_redirects');
const redirectsText = readFileSync(redirectsPath, 'utf8');
const parsed = ruleErrors(redirectsText);
for (const error of parsed.errors) fail(`public/_redirects ${error}`);

const bySource = new Map();
for (const rule of parsed.rules) {
  if (bySource.has(rule.from)) fail(`duplicate redirect source ${rule.from}`);
  bySource.set(rule.from, rule);
  if (rule.from === rule.to) fail(`redirect loops: ${rule.from}`);
}

const sources = new Set(parsed.rules.map((rule) => rule.from));
for (const rule of parsed.rules) {
  if (sources.has(rule.to)) fail(`redirect chain: ${rule.from} -> ${rule.to}`);
}

if (!bySource.has('/visual-lab') || bySource.get('/visual-lab')?.to !== '/studio') {
  fail('missing /visual-lab /studio 301');
}

for (const rule of parsed.rules) {
  if (rule.from.endsWith('/')) continue;
  const slash = bySource.get(`${rule.from}/`);
  if (!slash) fail(`${rule.from} has no trailing-slash rule`);
  else if (slash.to !== rule.to) fail(`${rule.from}/ redirects to ${slash.to}, expected ${rule.to}`);
}

const moved = map.filter((row) => row.oldPath !== row.path);
if (map.length !== 236) fail(`url map has ${map.length} rows, expected 236`);

function oneHop(from, expected) {
  const rule = bySource.get(from);
  if (!rule) {
    fail(`no redirect for ${from}`);
    return;
  }
  if (rule.to !== expected) fail(`${from} redirects to ${rule.to}, expected ${expected}`);
  if (bySource.has(rule.to)) fail(`${from} -> ${rule.to} is a second hop`);
  try {
    statSync(htmlPath(expected));
  } catch {
    fail(`${from} lands on ${expected}, which is not a built page`);
  }
}

oneHop('/visual-lab', '/studio');
oneHop('/visual-lab/', '/studio');
for (const row of moved) {
  oneHop(row.oldPath, row.path);
  oneHop(`${row.oldPath}/`, row.path);
}

for (const row of map) {
  if (row.oldPath === row.path && bySource.has(row.oldPath)) {
    fail(`self-redirect for unchanged URL ${row.oldPath}`);
  }
}

const expectedSources = new Set(['/visual-lab', '/visual-lab/']);
for (const row of moved) {
  expectedSources.add(row.oldPath);
  expectedSources.add(`${row.oldPath}/`);
}
for (const source of bySource.keys()) {
  if (!expectedSources.has(source)) fail(`unexpected redirect ${source}`);
}

const currentTitle = new Map(map.map((row) => [row.path, row.title]));

const srcFiles = walk(join(root, 'src')).filter((path) =>
  /\.(md|mdx|astro|ts|tsx|js|mjs)$/.test(path),
);

for (const row of moved) {
  for (const file of srcFiles) {
    const text = readFileSync(file, 'utf8');
    if (containsPath(text, row.oldPath)) {
      fail(`${relative(root, file)} still contains ${row.oldPath}`);
    }
  }
}

const currentTitles = new Set(map.map((row) => row.title));
const retiredTitles = [...new Set(map.map((row) => row.oldTitle))].filter((title) => !currentTitles.has(title));

const linkLabel = /\[([^\]]+)\]\((\/(?:knowledge|guides)\/[^)#\s]+)\)/g;
for (const file of srcFiles) {
  const text = readFileSync(file, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, index) => {
    const quoted = line.match(/title:\s*(['"])(.*?)\1/);
    const bare = line.match(/^\s*(?:-\s+)?title:\s+([^'"]\S.*?)\s*$/);
    const value = quoted?.[2] ?? bare?.[1];
    if (!value || !retiredTitles.includes(value)) return;
    const window = lines.slice(Math.max(0, index - 2), index + 3).join('\n');
    const inArticle = file.includes('/content/notes/') || file.includes('/content/guides/');
    if (inArticle || window.includes('/knowledge/') || window.includes('/guides/')) {
      fail(`${relative(root, file)} still titles an article “${value}”`);
    }
  });
  for (const match of text.matchAll(linkLabel)) {
    const label = match[1];
    const href = match[2];
    const expected = currentTitle.get(href);
    if (expected && label !== expected) {
      fail(`${relative(root, file)} labels ${href} as “${label}”`);
    }
  }
}

for (const row of map) {
  const folder = row.path.startsWith('/knowledge/') ? 'notes' : 'guides';
  const slug = row.path.slice(row.path.lastIndexOf('/') + 1);
  const md = join(root, 'src/content', folder, `${slug}.md`);
  const mdx = join(root, 'src/content', folder, `${slug}.mdx`);
  let file;
  try {
    file = readFileSync(md, 'utf8');
  } catch {
    file = readFileSync(mdx, 'utf8');
  }
  const frontmatter = file.split('---', 2)[1] ?? '';
  const title = frontmatter.match(/^title:\s*(.+)$/m)?.[1];
  const meta = frontmatter.match(/^metaTitle:\s*(.+)$/m)?.[1];
  const description = frontmatter.match(/^description:\s*(.+)$/m)?.[1];
  const parsedTitle = title && JSON.parse(title);
  const parsedMeta = meta && JSON.parse(meta);
  const parsedDescription = description && JSON.parse(description);
  if (parsedTitle !== row.title) fail(`${row.path} title is ${parsedTitle}`);
  if (parsedMeta !== row.meta) fail(`${row.path} metaTitle is ${parsedMeta}`);
  if (parsedDescription !== row.description) fail(`${row.path} description is ${parsedDescription}`);
  if (row.meta.length > 60) fail(`${row.path} metaTitle is ${row.meta.length} characters`);
  if (row.description.length < 120 || row.description.length > 160) {
    fail(`${row.path} description is ${row.description.length} characters`);
  }
}

const titles = map.map((row) => row.title);
const descriptions = map.map((row) => row.description);
const metas = map.map((row) => row.meta);
for (const [label, values] of [
  ['title', titles],
  ['description', descriptions],
  ['metaTitle', metas],
]) {
  const seen = new Map();
  for (const value of values) {
    if (seen.has(value)) fail(`duplicate ${label}: ${value}`);
    seen.set(value, true);
  }
}
for (const row of map) {
  const text = row.description.toLowerCase();
  for (const phrase of ['covering', 'with a diagram', 'runnable code', 'snippet you can run']) {
    if (text.includes(phrase)) fail(`${row.path} description contains “${phrase}”`);
  }
}

const distRedirects = join(root, 'dist/_redirects');
let builtRedirects = '';
try {
  builtRedirects = readFileSync(distRedirects, 'utf8');
} catch {
  fail('dist/_redirects is missing. Build first so public/_redirects is copied into dist.');
}
if (builtRedirects && builtRedirects !== redirectsText) {
  fail('dist/_redirects does not match public/_redirects');
}

for (const row of map) {
  try {
    statSync(htmlPath(row.path));
  } catch {
    fail(`built page missing for ${row.path}`);
  }
}

try {
  statSync(htmlPath('/studio'));
} catch {
  fail('built page missing for /studio');
}

const xml = walk(join(root, 'dist')).filter((path) => path.endsWith('.xml'));
const sitemap = xml.map((path) => readFileSync(path, 'utf8')).join('\n');
for (const row of map) {
  if (!containsPath(sitemap, row.path)) fail(`sitemap omits ${row.path}`);
  if (row.oldPath !== row.path && containsPath(sitemap, row.oldPath)) {
    fail(`sitemap still lists ${row.oldPath}`);
  }
}

const htmlFiles = walk(join(root, 'dist')).filter((path) => path.endsWith('.html'));
const html = htmlFiles.map((path) => readFileSync(path, 'utf8')).join('\n');
for (const row of moved) {
  const needle = `${row.oldPath}"`;
  const needle2 = `${row.oldPath}'`;
  if (html.includes(needle) || html.includes(needle2)) {
    fail(`built HTML still links to ${row.oldPath}`);
  }
}

for (const row of map) {
  const page = readFileSync(htmlPath(row.path), 'utf8');
  const canonical = page.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? '';
  if (!canonical.endsWith(row.path)) fail(`${row.path} canonical is ${canonical}`);
  const og = page.match(/<meta property="og:title" content="([^"]*)"/)?.[1] ?? '';
  if (!og.startsWith(row.meta)) fail(`${row.path} og:title is ${og}`);
  const blocks = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const graph = blocks.map((match) => match[1]).join('\n');
  const headline = `"headline":${JSON.stringify(row.meta)}`;
  if (!graph.includes(headline)) {
    fail(`${row.path} JSON-LD headline is not the meta title`);
  }
  if (!graph.includes(`"url": ${JSON.stringify(`https://ranjeetdhumal.com${row.path}`)}`) && !graph.includes(row.path)) {
    fail(`${row.path} JSON-LD url does not use the new path`);
  }
}

if (errors.length > 0) {
  console.error(`test:redirects failed (${errors.length})`);
  for (const error of errors.slice(0, 40)) console.error(`- ${error}`);
  if (errors.length > 40) console.error(`- … and ${errors.length - 40} more`);
  process.exit(1);
}

console.log(
  `test:redirects passed: ${parsed.rules.length} explicit 301 rules (${parsed.rules.filter((rule) => !rule.dynamic).length} static, 0 dynamic), ${moved.length} moved URLs with slash variants, ${map.length} pages`,
);
