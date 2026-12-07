// Search and filters for the showcase, and its own WebMCP tools. Data comes from sites.json;
// text from the listed sites is only ever set with textContent.
(() => {
  const form = document.getElementById('search');
  const query = form.elements.query;
  const section = form.elements.section;
  const status = document.getElementById('status');
  const rows = [...document.querySelectorAll('.site')];
  const groups = [...document.querySelectorAll('.group')];

  function apply() {
    const words = query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const only = section.value;
    let shown = 0;
    for (const row of rows) {
      const match = (!only || row.dataset.section === only) && words.every((w) => row.dataset.search.includes(w));
      row.hidden = !match;
      if (match) shown++;
    }
    for (const group of groups) group.hidden = !group.querySelector('.site:not([hidden])');
    status.textContent = shown === rows.length ? `${rows.length} sites` : `${shown} of ${rows.length} sites`;
    const params = new URLSearchParams();
    if (query.value.trim()) params.set('q', query.value.trim());
    if (only) params.set('section', only);
    history.replaceState(null, '', params.size ? `?${params}` : location.pathname);
  }

  const initial = new URLSearchParams(location.search);
  query.value = initial.get('q') || '';
  section.value = initial.get('section') || '';
  query.addEventListener('input', apply);
  section.addEventListener('change', apply);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
    // Declarative WebMCP: an agent that submitted the form gets the matching sites back.
    if (event.agentInvoked && typeof event.respondWith === 'function') {
      event.respondWith(data.then((d) => JSON.stringify(searchSites(d, { query: query.value, section: section.value }))));
    }
  });
  document.querySelectorAll('.chip').forEach((chip) => chip.addEventListener('click', () => {
    query.value = chip.dataset.query;
    apply();
    form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }));
  if (query.value || section.value) apply();

  // --- WebMCP: the list itself can be searched by an agent ---
  const data = fetch('sites.json').then((r) => r.json());
  const summary = (s) => ({ name: s.name, url: s.url, section: s.section, description: s.description, tools: s.tools.map((t) => t.name) });

  function searchSites(d, { query: q = '', section: sec = '', limit = 20 } = {}) {
    const words = String(q).toLowerCase().split(/\s+/).filter(Boolean);
    return d.sites
      .filter((s) => s.verified && (!sec || s.section === sec))
      .filter((s) => {
        const text = [s.name, s.description, ...s.tools.map((t) => t.name)].join(' ').toLowerCase();
        return words.every((w) => text.includes(w));
      })
      .slice(0, Math.min(Number(limit) || 20, 50))
      .map(summary);
  }

  const reply = (value) => ({ content: [{ type: 'text', text: JSON.stringify(value) }] });
  const tools = [
    {
      name: 'search_sites',
      description: 'Search live websites that expose WebMCP tools, by words in their name, description or tool names. Returns each site with its URL, section and tool names.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Words to match, for example "search_products" or "booking".' },
          section: { type: 'string', description: 'Limit to one section; see list_sections.' },
          limit: { type: 'number', description: 'At most this many results (default 20, max 50).' },
        },
      },
      execute: async (args = {}) => reply(searchSites(await data, args)),
    },
    {
      name: 'get_site',
      description: 'Get one listed site with every WebMCP tool it registered on load, including each tool description.',
      inputSchema: { type: 'object', properties: { name: { type: 'string', description: 'The site name as listed.' } }, required: ['name'] },
      execute: async ({ name } = {}) => {
        const site = (await data).sites.find((s) => s.name.toLowerCase() === String(name).toLowerCase());
        return reply(site || { error: `No listed site named ${name}` });
      },
    },
    {
      name: 'list_sections',
      description: 'List the sections of the list with the number of sites in each.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => {
        const d = await data;
        return reply(d.sections.map((s) => ({ section: s, sites: d.sites.filter((x) => x.verified && x.section === s).length })));
      },
    },
  ];
  const mc = document.modelContext || navigator.modelContext;
  if (mc && typeof mc.registerTool === 'function') tools.forEach((t) => mc.registerTool(t));
  else if (mc && typeof mc.provideContext === 'function') mc.provideContext({ tools });
})();
