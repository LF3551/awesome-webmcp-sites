import test from 'node:test';
import assert from 'node:assert/strict';
import { commonTools, datasetJsonLd, esc, renderPage, sitemapXml } from './build-site.mjs';

const site = (name, tools, extra = {}) => ({
  name, url: `https://${name.toLowerCase()}.example/`, section: 'Tools and utilities', description: `${name} site.`, verified: true,
  tools: tools.map((t) => ({ name: t, description: `Does ${t}.`, kind: 'script' })), ...extra,
});

test('esc: text from listed sites cannot become markup', () => {
  assert.equal(esc(`<img src=x onerror="alert('x')">&`), '&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;');
  assert.equal(esc(undefined), '');
});

test('commonTools: names used by more than one site, counted once per site', () => {
  const sites = [site('A', ['search', 'search', 'cart']), site('B', ['search', 'cart']), site('C', ['search', 'solo'])];
  assert.deepEqual(commonTools(sites), [['search', 3], ['cart', 2]]);
});

test('renderPage: every verified site and its tools, escaped; failing sites left out', () => {
  const data = {
    checkedAt: '2026-12-07T06:00:00Z', sections: ['Tools and utilities'],
    sites: [site('Good', ['find_<b>']), site('Down', ['x'], { verified: false })],
  };
  const html = renderPage(data);
  assert.match(html, /Good<\/a>/);
  assert.match(html, /<code>find_&lt;b&gt;<\/code>/);
  assert.doesNotMatch(html, /find_<b>/);
  assert.doesNotMatch(html, /Down<\/a>/);
  assert.match(html, /<dd>1<\/dd>/, 'one verified site');
  assert.match(html, /toolname="search_sites"/, 'the page offers its own WebMCP form');
});

test('dataset structured data: valid JSON, the author, and no way to end the script element', () => {
  const data = { checkedAt: '2026-12-07T06:00:00Z', sections: [], sites: [] };
  const json = datasetJsonLd(data, 2, 5);
  const parsed = JSON.parse(json);
  assert.equal(parsed['@type'], 'Dataset');
  assert.equal(parsed.creator.name, 'Aleksei Aleinikov');
  assert.match(parsed.distribution[0].contentUrl, /sites\.json$/);
  assert.doesNotMatch(datasetJsonLd({ ...data, checkedAt: '</script><b>' }, 1, 1), /<\/script>/);
  assert.match(sitemapXml(data), /<lastmod>2026-12-07<\/lastmod>/);
});
