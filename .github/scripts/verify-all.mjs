// Weekly check of every listed site: loads each page in a browser and confirms tools are still registered.
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { detectWith, launchOptions } from './detect.mjs';
import { parseEntries } from './readme.mjs';
import { MANUAL_CHECKS } from './manual-checks.mjs';

const entries = parseEntries(readFileSync('README.md', 'utf8')).filter((e) => !['Contents', 'FAQ'].includes(e.section)).slice(0, Number(process.env.VERIFY_LIMIT) || undefined);
const browser = await chromium.launch(launchOptions());
const results = [];
let next = 0;

async function worker() {
  while (next < entries.length) {
    const e = entries[next++];
    let r = await detectWith(browser, e.url);
    if (!r.ok) r = await detectWith(browser, e.url);
    results.push({ entry: e, result: r });
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();

// The open dataset: every listed site with the tools it registered on load in this run.
results.sort((a, b) => a.entry.index - b.entry.index);
const sites = results.map(({ entry, result }) => ({
  name: entry.name,
  url: entry.url,
  section: entry.section,
  description: entry.desc,
  verified: result.ok,
  tools: [
    ...result.tools.map((t) => ({ name: t.name, description: t.description, kind: 'script' })),
    ...result.forms.map((f) => ({ name: f.name, description: f.description, kind: 'form' })),
  ],
}));
const sections = [...new Set(entries.map((e) => e.section))];
const dataset = {
  source: 'https://github.com/LF3551/awesome-webmcp-sites',
  checkedAt: new Date().toISOString(),
  count: sites.length,
  verified: sites.filter((s) => s.verified).length,
  toolCount: sites.reduce((n, s) => n + s.tools.length, 0),
  sections,
  sites,
};
writeFileSync(process.env.SITES_JSON || 'sites.json', `${JSON.stringify(dataset, null, 2)}\n`);

const failed = results.filter((x) => !x.result.ok && !MANUAL_CHECKS[x.entry.url]).sort((a, b) => a.entry.name.localeCompare(b.entry.name));
const lines = failed.map((x) => `- [${x.entry.name}](${x.entry.url}) - ${x.result.error || `HTTP ${x.result.status}, no WebMCP tools registered on load`}`);
writeFileSync('report.md', `${failed.length} of ${entries.length} listed sites did not register WebMCP tools on load in this run. Check each one and remove or fix the entry.\n\n${lines.join('\n')}\n`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `failed=${failed.length}\n`);
console.log(`${entries.length - failed.length}/${entries.length} sites verified`);
