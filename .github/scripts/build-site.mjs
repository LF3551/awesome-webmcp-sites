// Builds the showcase site (GitHub Pages) from the dataset written by verify-all.mjs:
//   _site/index.html   every site and its tools, pre-rendered (works without JavaScript)
//   _site/sites.json   the open dataset
//   _site/app.js, style.css
// Tool names and descriptions come from the listed sites: everything is escaped.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const OUT = path.join(ROOT, '_site');
const REPO = 'https://github.com/LF3551/awesome-webmcp-sites';
const PAGES = 'https://lf3551.github.io/awesome-webmcp-sites/';
const AUTHOR = { '@type': 'Person', name: 'Aleksei Aleinikov', url: 'https://www.alekseialeinikov.com', sameAs: ['https://github.com/LF3551'] };

// schema.org Dataset, so the data can appear in Google Dataset Search. '<' is escaped so the JSON
// cannot end the script element.
export function datasetJsonLd(data, siteCount, toolCount) {
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Awesome WebMCP Sites: live websites and their WebMCP tools',
    description: `${siteCount} live websites that expose ${toolCount} tools to AI agents with WebMCP, each opened in a real browser and re-checked every week: the site, its section, and every tool it registers on load (name, description, JavaScript or HTML form).`,
    url: PAGES,
    sameAs: REPO,
    license: 'https://opensource.org/licenses/MIT',
    isAccessibleForFree: true,
    keywords: ['WebMCP', 'AI agents', 'Model Context Protocol', 'browser agents', 'agentic web'],
    creator: AUTHOR,
    maintainer: AUTHOR,
    dateModified: data.checkedAt,
    distribution: [{ '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${PAGES}sites.json` }],
  });
  return json.replace(/</g, '\\u003c');
}

export function sitemapXml(data) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${PAGES}</loc><lastmod>${data.checkedAt.slice(0, 10)}</lastmod></url>\n</urlset>\n`;
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// The most common tool names across sites, counted once per site.
export function commonTools(sites, limit = 12) {
  const counts = new Map();
  for (const site of sites) {
    for (const name of new Set(site.tools.map((t) => t.name).filter(Boolean))) counts.set(name, (counts.get(name) || 0) + 1);
  }
  return [...counts].filter(([, n]) => n > 1).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, limit);
}

const dateOf = (iso) => new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(iso));

function siteRow(site) {
  const tools = site.tools.filter((t) => t.name);
  const search = [site.name, site.description, ...tools.map((t) => t.name)].join(' ').toLowerCase();
  return `<li class="site" data-section="${esc(site.section)}" data-search="${esc(search)}">
  <div class="site-head">
    <a class="site-name" href="${esc(site.url)}" rel="noopener">${esc(site.name)}</a>
    <span class="site-count">${tools.length === 1 ? '1 tool' : `${tools.length} tools`}</span>
  </div>
  <p class="site-desc">${esc(site.description)}</p>
  ${tools.length ? `<details class="tools">
    <summary>${tools.slice(0, 4).map((t) => `<code>${esc(t.name)}</code>`).join(' ')}${tools.length > 4 ? ` <span class="more">and ${tools.length - 4} more</span>` : ''}</summary>
    <dl>${tools.map((t) => `<div><dt><code>${esc(t.name)}</code>${t.kind === 'form' ? ' <span class="kind">form</span>' : ''}</dt><dd>${esc(t.description) || '<span class="none">No description</span>'}</dd></div>`).join('')}</dl>
  </details>` : ''}
</li>`;
}

// The star count is read once at build time; without it the button just has no number.
export async function fetchStars(repoUrl, token = process.env.GITHUB_TOKEN) {
  try {
    const api = repoUrl.replace('https://github.com/', 'https://api.github.com/repos/');
    const res = await fetch(api, { headers: { accept: 'application/vnd.github+json', ...(token ? { authorization: `Bearer ${token}` } : {}) } });
    if (!res.ok) return null;
    const count = (await res.json()).stargazers_count;
    return Number.isInteger(count) ? count : null;
  } catch {
    return null;
  }
}

export function renderPage(data, { stars = null } = {}) {
  const sites = data.sites.filter((s) => s.verified);
  const common = commonTools(sites);
  const formSites = sites.filter((s) => s.tools.some((t) => t.kind === 'form')).length;
  const toolCount = sites.reduce((n, s) => n + s.tools.length, 0);
  const sections = data.sections.filter((name) => sites.some((s) => s.section === name));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Awesome WebMCP Sites: live sites with tools for AI agents</title>
<meta name="description" content="${sites.length} live websites that expose ${toolCount} tools to AI agents with WebMCP, verified in a real browser every week. Search the sites and their tools, or download the dataset.">
<link rel="canonical" href="https://lf3551.github.io/awesome-webmcp-sites/">
<meta property="og:title" content="Awesome WebMCP Sites">
<meta property="og:description" content="${sites.length} live websites with ${toolCount} WebMCP tools for AI agents, verified every week.">
<meta name="author" content="Aleksei Aleinikov">
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${datasetJsonLd(data, sites.length, toolCount)}</script>
</head>
<body>
<header class="top">
  <div class="wrap">
    <p class="crumb"><a href="${REPO}">LF3551/awesome-webmcp-sites</a></p>
    <h1>Awesome WebMCP Sites</h1>
    <p class="intro">Live websites that give AI agents tools with <a href="https://github.com/webmachinelearning/webmcp">WebMCP</a>: a name, a description and a schema instead of buttons to guess. Each site is opened in a real browser and re-checked every week.</p>
    <dl class="figures">
      <div><dt>Sites</dt><dd>${sites.length}</dd></div>
      <div><dt>Tools found</dt><dd>${toolCount}</dd></div>
      <div><dt>Checked</dt><dd><time datetime="${esc(data.checkedAt)}">${dateOf(data.checkedAt)}</time></dd></div>
    </dl>
    <p class="actions">
      <a class="button" href="${REPO}">Star the list on GitHub${Number.isInteger(stars) ? ` · ★ ${stars.toLocaleString('en-US')}` : ''}</a>
      <a class="button is-quiet" href="sites.json" download>Download sites.json</a>
      <a class="button is-quiet" href="${REPO}/blob/main/CONTRIBUTING.md">Add your site</a>
    </p>
  </div>
</header>

<main class="wrap">
  <section class="common" aria-labelledby="common-title">
    <h2 id="common-title">The tools sites offer most</h2>
    <p>Tool names used by more than one site. ${formSites} of ${sites.length} sites declare a tool on an HTML form; the rest register them from JavaScript.</p>
    <ul class="chips">${common.map(([name, n]) => `<li><button type="button" class="chip" data-query="${esc(name)}"><code>${esc(name)}</code> <span>${n}</span></button></li>`).join('')}</ul>
  </section>

  <form id="search" class="search" role="search" toolname="search_sites" tooldescription="Search the listed WebMCP sites by name, description or tool name, optionally within one section.">
    <label class="field">
      <span>Search sites and tools</span>
      <input type="search" name="query" placeholder="search_products, booking, docs…" autocomplete="off">
    </label>
    <label class="field">
      <span>Section</span>
      <select name="section">
        <option value="">All sections</option>
        ${sections.map((s) => `<option>${esc(s)}</option>`).join('')}
      </select>
    </label>
    <button type="submit" class="button">Search</button>
  </form>
  <p class="status" id="status" aria-live="polite">${sites.length} sites</p>

  ${sections.map((name) => `<section class="group" id="${slug(name)}" data-group="${esc(name)}">
    <h2>${esc(name)}</h2>
    <ul class="sites">${sites.filter((s) => s.section === name).map(siteRow).join('')}</ul>
  </section>`).join('')}
</main>

<section class="wrap cta" aria-labelledby="cta-title">
  <h2 id="cta-title">Found something useful?</h2>
  <p>A star on GitHub helps other people find this list. New entries and fixes are welcome too.</p>
  <p class="actions">
    <a class="button" href="${REPO}">Star on GitHub</a>
    <a class="button is-quiet" href="${REPO}/blob/main/CONTRIBUTING.md">Add an entry</a>
  </p>
</section>
<footer class="wrap foot">
  <p>Maintained by <a href="https://www.alekseialeinikov.com">Aleksei Aleinikov</a>. Built from <a href="${REPO}">the list on GitHub</a> and <a href="sites.json">its dataset</a> (MIT license). This page registers WebMCP tools too: <code>search_sites</code>, <code>get_site</code> and <code>list_sections</code>.</p>
</footer>
<script src="app.js" defer></script>
</body>
</html>
`;
}

if (process.argv[1] && process.argv[1].endsWith('build-site.mjs')) {
  const input = process.argv[2] || 'sites.json';
  const data = JSON.parse(readFileSync(input, 'utf8'));
  mkdirSync(OUT, { recursive: true });
  writeFileSync(path.join(OUT, 'index.html'), renderPage(data, { stars: await fetchStars(REPO) }));
  writeFileSync(path.join(OUT, 'sites.json'), `${JSON.stringify(data, null, 2)}\n`);
  for (const file of ['app.js', 'style.css']) copyFileSync(path.join(ROOT, 'site', file), path.join(OUT, file));
  writeFileSync(path.join(OUT, 'sitemap.xml'), sitemapXml(data));
  writeFileSync(path.join(OUT, '.nojekyll'), '');
  console.log(`_site/ built: ${data.verified} of ${data.count} sites, ${data.toolCount} tools`);
}
