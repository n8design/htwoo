#!/usr/bin/env node
/**
 * Builds the hTWOo Core workbench that htwoo.io publishes at /htwoo-core/, then adds what Pattern Dump can't do yet.
 *
 *   node scripts/workbench-build.mjs            (npm run pd:build)
 *
 * 1. `pd build`, hosted at <path of SITE_URL>htwoo-core/. SITE_URL is the website's address (default
 *    https://htwoo.io/); a fork serves the site under a path, so the workbench moves with it.
 * 2. Pattern Lab's addresses keep working. Until 2.9.x, /htwoo-core/ was Pattern Lab's build, and other sites link
 *    to its pages:
 *    - patterns/<id>/<id>.rendered.html and .markup-only.html become redirect pages to the pattern's preview;
 *    - patterns/<folder id>/index.html becomes a redirect page to the folder's page;
 *    - /htwoo-core/?p=<id> is sent on by a script in the workbench's index.html: a pattern to its page (a variant to
 *      its component's variants), a folder (viewall-<folder id>) to the folder's page, `all` to the start page.
 *      Both of Pattern Lab's names are accepted: the id (atoms-avatar-avatar-16) and the short name (atoms-avatar-16).
 *    The ids are derived from the templates by Pattern Lab's rule: the top folder, the folder below it and the file
 *    name, with a variant's name appended.
 * 3. Every HTML page gets `noindex, nofollow`, as Pattern Lab's pages had: the workbench stays out of search while
 *    the website is indexed.
 *
 * WORKAROUND: steps 2 and 3 stand in for features Pattern Dump 1.1.0 doesn't have (a workbench that is marked
 * noindex, and redirects from a previous tool's addresses). They go when Pattern Dump can do it.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const patterns = join(root, 'src', '_patterns');
const out = join(root, 'pd-dist');
const canonicalBase = 'https://htwoo.io/htwoo-core/';

const siteUrl = new URL(process.env.SITE_URL ?? 'https://htwoo.io/');
const basePath = `${siteUrl.pathname.replace(/\/?$/, '/')}htwoo-core/`;

const build = spawnSync('npx', ['--no-install', 'pd', 'build', '--base', basePath], { cwd: root, stdio: 'inherit' });
if (build.status !== 0) process.exit(build.status ?? 1);

const toPosix = p => p.split(sep).join('/');
const walkDirs = dir => readdirSync(dir, { withFileTypes: true })
  .filter(e => e.isDirectory())
  .flatMap(e => [join(dir, e.name), ...walkDirs(join(dir, e.name))]);
const walkFiles = dir => readdirSync(dir, { withFileTypes: true })
  .flatMap(e => (e.isDirectory() ? walkFiles(join(dir, e.name)) : [join(dir, e.name)]));
const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** The template file (relative to src/_patterns, without .hbs) behind a workbench path such as atoms/avatar. */
function templateOf(path, variant) {
  const name = path.split('/').pop();
  const has = file => existsSync(join(patterns, `${file}.hbs`)) || (variant && existsSync(join(patterns, `${file}~${variant}.hbs`)));
  if (has(path)) return path;
  if (has(`${path}/${name}`)) return `${path}/${name}`;
  return path;
}

/** Pattern Lab's id and short name for a workbench preview path (atoms/avatar~16). */
function patternLabNames(previewPath) {
  const [path, variant] = previewPath.split('~');
  const parts = templateOf(path, variant).split('/');
  const name = parts[parts.length - 1];
  const id = parts.length > 2 ? [parts[0], parts[1], name].join('-') : parts.join('-');
  const short = `${parts[0]}-${name}`;
  const suffix = variant ? `-${variant}` : '';
  return { path, variant, id: id + suffix, short: short + suffix };
}

function redirectPage(target, title) {
  const href = escapeHtml(target.relative);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Moved to ${escapeHtml(title)} in hTWOo Core</title>
<link rel="canonical" href="${escapeHtml(canonicalBase + target.path)}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${href}">
</head>
<body>
<p>This page has moved to <a href="${href}">${escapeHtml(title)} in hTWOo Core</a>.</p>
</body>
</html>
`;
}

const problems = [];
const pageExists = path => existsSync(join(out, path, 'index.html'));

// Patterns: one per preview.
const previews = walkDirs(join(out, 'preview'))
  .filter(d => existsSync(join(d, 'index.html')))
  .map(d => toPosix(relative(join(out, 'preview'), d)));
const routes = {}; // ?p= name -> path under the workbench
const ids = new Map();
let pages = 0;
for (const preview of previews) {
  const { path, variant, id, short } = patternLabNames(preview);
  if (ids.has(id)) { problems.push(`${id}: both ${ids.get(id)} and ${preview}`); continue; }
  ids.set(id, preview);
  const page = variant ? `${path}/variants/` : `${path}/`;
  if (!pageExists(page)) problems.push(`${id}: no workbench page at ${page}`);
  routes[id] = page;
  routes[short] ??= page;
  const title = `${path.split('/').pop()}${variant ? ` (${variant})` : ''}`;
  for (const suffix of ['rendered.html', 'markup-only.html']) {
    const file = join(out, 'patterns', id, `${id}.${suffix}`);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, redirectPage({ path: `preview/${preview}/`, relative: `../../preview/${preview}/` }, title));
    pages++;
  }
}

// Folders: Pattern Lab listed the top two levels.
const folders = walkDirs(patterns)
  .map(d => toPosix(relative(patterns, d)))
  .filter(d => d.split('/').length <= 2 && readdirSync(join(patterns, d)).some(f => f.endsWith('.hbs') || statSync(join(patterns, d, f)).isDirectory()));
for (const folder of folders) {
  const id = folder.split('/').join('-');
  if (!pageExists(`${folder}/`)) { problems.push(`${id}: no workbench folder page at ${folder}/`); continue; }
  routes[`viewall-${id}`] = `${folder}/`;
  routes[id] ??= `${folder}/`;
  const file = join(out, 'patterns', id, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, redirectPage({ path: `${folder}/`, relative: `../../${folder}/` }, folder.split('/').pop()));
  pages++;
}
routes.all = '';

if (problems.length) {
  console.error(`❌ Pattern Lab addresses that have no workbench page:\n   ${problems.join('\n   ')}`);
  process.exit(1);
}

// ?p=<name> on the start page.
const indexFile = join(out, 'index.html');
const script = `<script>(function(){var p=new URLSearchParams(location.search).get("p");if(p===null)return;` +
  `var r=${JSON.stringify(routes)};if(!Object.prototype.hasOwnProperty.call(r,p))return;` +
  `location.replace(location.pathname.replace(/[^/]*$/,"")+r[p]);})();</script>`;
const index = readFileSync(indexFile, 'utf8');
if (!/<head[^>]*>/.test(index)) { console.error('❌ index.html has no <head>'); process.exit(1); }
writeFileSync(indexFile, index.replace(/<head[^>]*>/, m => `${m}\n${script}`));

// noindex on every page. The workbench's source views (source/**) are fragments it loads into its pages, without a
// <head> to carry the meta; they stay as they are.
let marked = 0, fragments = 0;
for (const file of walkFiles(out).filter(f => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  if (/<meta\s+name="robots"/i.test(html)) continue;
  if (!/<head[^>]*>/i.test(html)) {
    if (/<html[\s>]/i.test(html)) problems.push(toPosix(relative(out, file))); else fragments++;
    continue;
  }
  writeFileSync(file, html.replace(/<head[^>]*>/i, m => `${m}\n<meta name="robots" content="noindex, nofollow">`));
  marked++;
}
if (problems.length) {
  console.error(`❌ HTML pages without <head>, not marked noindex:\n   ${problems.join('\n   ')}`);
  process.exit(1);
}

console.log(`✅ ${basePath}: ${ids.size} patterns and ${folders.length} folders at their Pattern Lab addresses ` +
  `(${pages} redirect pages, ${Object.keys(routes).length} ?p= names), ${marked} pages marked noindex, ` +
  `${fragments} fragments left as they are`);
