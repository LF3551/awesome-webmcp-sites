# Awesome WebMCP Sites [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

Live websites that expose tools to AI agents with WebMCP, each one verified in a real browser and re-checked every week.

![Verified sites](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Flf3551.github.io%2Fawesome-webmcp-sites%2Fsites.json&query=%24.verified&label=verified%20sites&color=0b6e4f) ![WebMCP tools](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Flf3551.github.io%2Fawesome-webmcp-sites%2Fsites.json&query=%24.toolCount&label=WebMCP%20tools&color=0b6e4f) [![Verify and publish](https://github.com/LF3551/awesome-webmcp-sites/actions/workflows/publish.yml/badge.svg)](https://github.com/LF3551/awesome-webmcp-sites/actions/workflows/publish.yml)

⭐ If this list saves you time, star it: stars help other people find it. For the maintainer's other lists and new ones, [follow @LF3551](https://github.com/LF3551).

[WebMCP](https://github.com/webmachinelearning/webmcp) is a proposed web standard that lets a page register tools for AI agents: a name, a description, a JSON Schema and a function. An agent calls `search_products` instead of guessing which button to click. This list collects real sites that already do it, so you can see what good tools look like and test your agent against them.

**[Search the sites and every tool they expose](https://lf3551.github.io/awesome-webmcp-sites/)**, or take them all as [sites.json](https://lf3551.github.io/awesome-webmcp-sites/sites.json).

## Contents

- [Why list your site](#why-list-your-site)
- [Check your site](#check-your-site)
- [Use the data](#use-the-data)
- [Online shops and brands](#online-shops-and-brands)
- [Travel, events and local services](#travel-events-and-local-services)
- [Finance, jobs and business](#finance-jobs-and-business)
- [Developer platforms and docs](#developer-platforms-and-docs)
- [Tools and utilities](#tools-and-utilities)
- [Agent readiness and WebMCP tooling](#agent-readiness-and-webmcp-tooling)
- [Publications and personal sites](#publications-and-personal-sites)
- [Demos and playgrounds](#demos-and-playgrounds)
- [FAQ](#faq)

## Why list your site

- Developers building and testing agents look for live sites with real tools.
- A pull request with one line is merged automatically within minutes when the check passes.
- The weekly check tells you if your tools stop registering.
- Your tools appear in the searchable list and in the dataset that agent builders test with.

Once listed, you can show it:

```markdown
[![Listed on Awesome WebMCP Sites](https://img.shields.io/badge/Listed_on-Awesome_WebMCP_Sites-0b6e4f)](https://github.com/LF3551/awesome-webmcp-sites)
```

## Check your site

Open your page in Chrome with WebMCP enabled and run this in the console:

```js
await document.modelContext.getTools();
```

A tool is a name, a description, a JSON Schema for its input and a function:

```js
document.modelContext?.registerTool({
  name: 'search_products',
  description: 'Search the catalog by keywords. Returns product names, prices and links.',
  inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] },
  execute: async ({ query }) => searchProducts(query),
});
```

If `getTools()` lists your tools, the page is ready for this list. For plain forms, add `toolname` and `tooldescription` attributes to the `<form>`. Tools must register when the page loads: a tool that appears only after a click is not detected. Add your site with a one-line pull request; the steps are in the contributing guide.

## Use the data

Every week each listed site is opened in a browser and the tools it registers on load are recorded: the name, the description, and whether the tool comes from JavaScript or an HTML form. The result is published as `sites.json`, so you can test an agent against real tools, compare how sites describe them, or build on the list.

```js
const { sites } = await (await fetch('https://lf3551.github.io/awesome-webmcp-sites/sites.json')).json();
const carts = sites.filter((site) => site.tools.some((tool) => tool.name === 'get_cart'));
```

The searchable list is built from the same data, and registers WebMCP tools of its own: an agent can call `search_sites`, `get_site` and `list_sections`.

## Online shops and brands

- [Allbirds](https://www.allbirds.com/) - Shoes and clothing store; agents can search the catalog, browse the store and read product details.
- [Alo Yoga](https://www.aloyoga.com/) - Yoga clothing and accessories store; agents can search the catalog and browse products.
- [Away](https://www.awaytravel.com/) - Travel essentials store; agents can search the catalog and read product details.
- [Bestprice](https://www.bestprice.gr/) - Greek price comparison site; agents can search products and open the results.
- [Bitrefill](https://www.bitrefill.com/) - Browse, buy, and manage gift cards, mobile top-ups, and eSIMs across 180+ countries; agents can search products, check prices, pay with crypto, card, Apple Pay or Google Pay and track the order.
- [Brooklinen](https://www.brooklinen.com/) - Bedding store; agents can search the catalog and browse products.
- [Dupe.com](https://dupe.com/) - Finds affordable alternatives to designer products; agents can search for dupes.
- [Glossier](https://www.glossier.com/) - Beauty store; agents can search the catalog and browse products.
- [HeroesPrint](https://www.heroesprint.eu/en/order-with-your-ai-agent.html) - Online print store where agents can compare materials and sizes, quote printing and shipping, and prepare a cart for customer review.
- [Ippodo Tea](https://ippodotea.com/) - Family-run Kyoto tea company; agents can recommend teas and read brewing guides.
- [Kith](https://www.kith.com/) - Fashion and lifestyle store; agents can search the catalog, browse the store and read product details.
- [Reebok](https://www.reebok.com/) - Athletic shoes and apparel; agents can search the catalog and browse the store.
- [Rothy's](https://rothys.com/) - Shoes and bags store; agents can search the catalog, browse the store and read product details.
- [Send Christmas Postcard](https://sendchristmaspostcard.com/) - Agents can pick a design, quote and prepare real paper Christmas postcards, and get a checkout link.

## Travel, events and local services

- [Airport Lounge List](https://airportloungelist.com/) - Search 2,600+ airport lounges at 870+ airports; agents can look up lounges by airport and read lounge details.
- [eSIM Data Plans](https://flo-voice1.com/esim) - Data eSIMs for travelers; agents can list plans and buy a plan.
- [Fever](https://feverup.com/) - Discover and book events and experiences; agents can search plans, toggle favorites and list cities.
- [iQuota](https://iquota.io/es) - Independent hotels and holiday rentals in Spain; agents can search live availability and prices and read property details.
- [NaCzarter](https://naczarter.pl/en/developers/webmcp) - Charter booking site; agents can search charters, get quotes and read charter details.
- [NuboTrip](https://nubotrip.com/) - Agents can look up bilateral visa and arrival card rules across 14 destinations, compare carrier roaming vs 5G eSIM costs, convert currencies with DCC checks, and evaluate EU261/UK261/US DOT flight delay claims.

## Finance, jobs and business

- [AllRatesToday](https://allratestoday.com/) - Exchange rate API for developers; agents can look up a currency rate, list the covered central banks and read the latest official rate table of one of them.
- [Carejobs](https://carejobs.now/) - Search open nursing, allied health and care jobs; agents can search jobs and check pay.
- [Coinranking](https://coinranking.com/chart/coin/Qwsogvtv82FCd+bitcoin-btc/price) - Cryptocurrency price tracker; agents can drive the Pro Chart through tools.
- [ConversorSEPA](https://www.conversorsepa.es/utilidades) - Free SEPA utilities in Spanish; agents can validate IBANs and SEPA direct debit XML, generate IBANs, SEPA creditor identifiers and GiroCodes, and search the SEPA help center.
- [Corpus](https://corpuslaw.us/) - Company formation in all 50 US states; agents can draft a formation application and search state and local requirements.
- [CorpusIQ](https://www.corpusiq.io/) - Business intelligence over company data spread across separate tools; agents can look up product details and check which business tools it connects to.
- [GenerateSEPA](https://www.generatesepa.com/utilities) - Free SEPA tools; agents can validate IBANs and SEPA direct debit XML, generate IBANs, SEPA creditor identifiers and GiroCodes, and search the SEPA help center.
- [Himalayas](https://himalayas.app/) - Remote job board; agents can search for remote jobs, view job details and look up companies.
- [Independent Insurance Agencies](https://independentinsuranceagencies.com/) - Directory of independent insurance agency offices in the US; agents can search offices by place and find and read state and town pages.
- [Moon Catcher Wire](https://www.mooncatcherwire.com/) - Crypto news site; agents can read the current board of stories ranked by AI market-impact score, search stories, list topics and read Bitcoin signals.
- [Nexus Link](https://nexuslink.gg/) - Software, websites and AI studio in Gozo, Malta; agents can inspect C2PA image credentials, fetch company details and list studio and Malta service packages.
- [QuePlan.cl](https://queplan.cl/Comparar/Seguros-de-Salud) - Health insurance comparator in Chile; agents can set a household profile, filter by insurer, provider network or health system, sort and compare plans, create a shareable link and prepare a quote request.
- [ROI.fyi](https://roi.fyi/) - Free financial calculators for loans, mortgages, retirement, taxes and investment returns; agents can run the page's calculator with their own inputs and read the answer with a shareable link.
- [Settled Estate](https://settledestate.com/webmcp/) - Browser tools to search estate guidance and compare options for online wills.
- [YubHub](https://yubhub.co/) - Live jobs from top employers pulled from careers pages; agents can search and browse jobs.

## Developer platforms and docs

- [AgenticSystemCore](https://agenticsystemcore.com/) - Site of an open specification, published as a typed knowledge graph; agents can search and read its items, list an item's typed links and check a selection of items.
- [Astronomer](https://www.astronomer.io/) - Managed Apache Airflow platform; agents can open the docs, book a demo and navigate the site.
- [Awesome Open\* Catalog](https://awesomeopen.github.io/awesome-open/) - Catalog of software named Open; agents can search, inspect, arrange and compare projects and read the list's sections and items.
- [Chainstack](https://chainstack.com/) - Blockchain infrastructure provider; agents can fetch site info and search its content.
- [ChronoVM](https://chronovm.com/) - Bare-metal Linux microVM cloud for AI agents; agents can mint a 24-hour trial API key, run live benchmark demos, estimate swarm costs and fetch pricing and SDK docs.
- [Cloudflare Developer Docs: WebMCP](https://developers.cloudflare.com/browser-run/features/webmcp/) - Cloudflare docs page about WebMCP in Browser Run; agents can search the docs.
- [Customer.io](https://customer.io/) - Customer engagement platform; agents can open product pages and start a free trial.
- [Fly.io](https://fly.io/) - App hosting on hardware-isolated VMs; agents can list resources, open the quickstart and navigate.
- [GitBook Docs](https://gitbook.com/docs) - Search the documentation, read full pages in Markdown and report documentation issues.
- [Glama](https://glama.ai/) - Directory of MCP servers, scanned and scored; agents can search servers.
- [Intlayer](https://intlayer.org/) - Internationalization and content management library; agents can search and list its documentation.
- [MCP-B Docs](https://docs.mcp-b.ai/) - WebMCP documentation with tutorials, polyfills and React packages; agents can read docs info.
- [Model Context Protocol](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) - Documentation of the Model Context Protocol; agents can search docs, read pages and navigate.
- [Neolit World](https://neolit.ai/world) - Directory of builders, supervised AI agents, freelance tenders and 52 free AI courses; agents can orient on the page, search directories, inspect profiles and build handoff URLs.
- [OpenAI Learn](https://learn.chatgpt.com/docs/webmcp) - Documentation site; agents can search OpenAI docs and look up pages and context.
- [Orshot](https://orshot.com/) - Generates images, PDFs and videos from templates; agents can search templates and read details.
- [ParlayAPI](https://jacobiusmakes.github.io/parlayapi-collections/archive-check/) - Check a game date against the reported first and last archive dates for one sportsbook and league, and get the row count and source link.
- [Pixly](https://pixly.gg/) - Minecraft server hosting billed by the hour; agents can sign in and run console commands.
- [Render](https://render.com/) - Cloud hosting platform; agents can search the docs and fetch pages as Markdown.
- [Sentry](https://sentry.io/welcome/) - Application monitoring for developers; agents can find the right Sentry destination.
- [Sites in the Woods](https://sitesinthewoods.com/) - Website monitor for people and AI agents; agents can list public status pages with their uptime and read the prices.
- [Telerik UI for Blazor Demos](https://demos.telerik.com/blazor-ui/marketing-campaigns/webmcp-operations-hub) - Blazor component demos where agents drive the examples, such as a warehouse map.
- [Zuplo](https://zuplo.com/) - API gateway for APIs, LLMs and MCP; agents can search docs and book a demo.

## Tools and utilities

- [Admin Toolkit](https://admintoolkit.io/) - Browser-based diagnostics for admins: agents can check AI crawler access, validate llms.txt and run DNS lookups.
- [AI Science Tracker](https://aisciencetracker.org/) - Catalog of AI-enabled scientific discoveries; agents can search discoveries and vulnerabilities and open a record with its original source.
- [Archipelago](https://warrenperez.com/en/archipelago/) - Maps a Notion workspace for free; agents can read service details and output.
- [AutoHorse](https://autohorse.top/en) - Developer utility workbench; agents can generate UUIDv7 and ULID identifiers, strip tracking parameters from URLs, decode JWT payloads, calculate automation payback, and fetch public 2026 GitHub receipts.
- [CalculatorLib](https://calculatorlib.com/) - Online calculators and unit converters; agents can search calculators, open one, read its inputs and run it on the page.
- [Cocktail](https://cocktail.glass/) - Browse 500 cocktail recipes by ingredient, glass or category; agents can search and fetch recipes.
- [Craft Quantities](https://craftquantities.com/developers/webmcp/) - Free construction quantity calculators with about 200 tools; agents can run calculators and look up formulas.
- [domains.fun](https://domains.fun/) - Search public domain listings, estimate one domain’s resale range in USD and compare possible buyer groups for up to ten names.
- [DomeinOpMaat](https://domeinopmaat.nl/) - Dutch domain and hosting company; agents can check whether a domain name is available, look up a site's host, mail, DNS and redirects, and compare hosting packages.
- [DuetKit](https://duetkit.is-an.ai/countries.html) - Check Claude Duet availability by billing country, search 249 locations and estimate monthly or annual Claude plan costs.
- [FilePico](https://filepico.com/en/) - Search for file processing tools by keyword or format and get direct links to matching tools.
- [Health Vietnam](https://healthvietnam.com/en/tools/bmi) - Multilingual health library with 60 clinical calculators and 52 quizzes; agents can list and run the calculators, search quizzes and articles, and read the evidence behind an article in 8 languages.
- [Image to SVG Converter](https://botmonster.com/image2svg/) - Converts PNG, JPEG and WebP images to SVG in the browser; agents can query site capabilities and blog posts.
- [JSON-stat WebMCP Explorer](https://jsonstat.com/webmcp/?url=https%3A%2F%2Fjson-stat.org%2Fsamples%2Fcollection.json) - Explore JSON-stat endpoints; agents can fetch datasets, inspect metadata and change the view.
- [K12 Academics Lesson Plans](https://lessonplans.k12academics.com/) - Library of 3,000 free PreK-12 lesson plans; agents can search by subject, grade and keyword, and fetch the flashcards and practice quiz for any lesson.
- [K12 Academics Professional Learning](https://pd.k12academics.com/) - Free ready-to-run professional development workshops for teachers; agents can search the catalogue by keyword and topic.
- [K12 Academics Resource Library](https://tools.k12academics.com/) - Free education guides, toolkits and calculators; agents can search all 81 entries, including the ones the page collapses out of view.
- [Kakeklar](https://kakeklar.no/?gjester=12&alder=6) - Free children's birthday calculator; agents can plan a party and get a shopping list.
- [Korean Romanize](https://korean-romanize.pages.dev/home) - Converts Korean Hangul addresses, place names and personal names to the Revised Romanization of Korean.
- [NotADevBlog](https://notadevblog.com/) - Browser tools for dates, time zones, cron, hashes, IBAN, JSON Schema and certificates; agents can find a function for a task and run it.
- [Open Agent Guide](https://www.openagentguide.com/) - Find AI tools by task and compare pricing, trust (data retention), integrations (MCP, SDKs) and portability (self-hosting, data export).
- [QR Code Crafter](https://qrcodecrafter.com/) - Free static QR codes without an account; agents can generate verified and bulk QR codes.
- [RemplirPDF](https://remplirpdf.fr/) - French rental document templates such as leases and rent receipts; agents can list the templates and open one in the online editor to fill it.
- [Scholar Sidekick](https://scholar-sidekick.com/integrations/webmcp) - Seven citation tools: agents can verify citations and audit bibliographies.
- [Simple Tool Stack](https://simpletoolstack.com/) - Free in-browser image and text tools; agents can discover the available tools.
- [SimplePDF](https://ai.simplepdf.com/editor) - Fill out and sign PDFs in the browser; agents can set field values and drive the embedded editor.
- [SpeedOf.Me](https://speedof.me/m/) - Internet speed test; agents can run a test and create a share link.
- [Stacktr](https://stacktr.ee/) - Sends reports, audits and proposals as private pages; agents can publish HTML.
- [Straighten](https://straighten.app) - Combine and mix pages from multiple documents into one clean PDF in the browser; agents can add files, rotate/crop/reorder pages, export the finished PDF and buy Pro passes autonomously over HTTP 402.
- [Tianji Ziwei](https://tianji-ziwei-a26.pages.dev/) - Deterministic Chinese lunisolar, Zi Wei Dou Shu chart, and 64-hexagram Yangzhai Feng Shui calculator; agents can compute charts, look up bedroom hexagrams, and check 2027 Tai Sui.
- [Timeline Studio](https://video-editor.ai-creator.top/) - Timeline-based video editor with AI voiceovers and captions; agents can inspect and edit tracks.
- [Toban](https://toban.app/) - Free duty-roster app in Japanese; agents can list schedules and current assignments.
- [Tsukaeru Check](https://tsukaeru-check.vercel.app/ai) - Free calculators; agents can test whether a campaign added purchases, size a holdout group, compare AI mention counts and write questions about a Japanese condo listing.
- [TypeMatchup](https://www.typematchup.org/) - Calculate Pokémon type effectiveness, check a single or dual type’s weaknesses and resistances, and list all 18 types.
- [Vidmoat](https://vidmoat.com/) - AI video editor; agents can search templates, help articles and tool pages, read current pricing, find the MCP and API connection details, and open pages of the site.
- [WebConverter](https://webconverter.app/webmcp.html) - File converter run as a WebMCP server: agents can convert images and combine them into PDFs.
- [WordMeasure](https://wordmeasure.com/) - Free word and character counter; agents can count text, check it against social and search limits, change its case and measure keyword density.

## Agent readiness and WebMCP tooling

- [Agent Ready](https://agent-ready.dev/) - Scores a website against the Vercel Agent Readability Spec and the llmstxt.org standard; agents can scan a site and fetch the report.
- [Discovered Labs](https://discoveredlabs.com/blog/prepare-your-website-for-webmcp-a-step-by-step-implementation-checklist) - Checklist for preparing a website for WebMCP; agents can calculate evaluation sample sizes and book an intro call.
- [Diting](https://diting.aginx.net/wpt.html) - Web platform test results of the Diting engine; agents can query them by suite or tier and fetch install commands.
- [FAF WebMCP Playground](https://faf.one/webmcp) - Score a project.faf file, generate AGENTS.md and fill the context card in the browser.
- [Growth Radar](https://growthradar.app/audit) - Free check of how Google and AI assistants read a website; agents can start a check.
- [Is AI Native](https://isainative.dev/) - Scans public GitHub repositories for prompts, instructions, agents, skills, hooks and MCP use.
- [Known Good WebMCP Checker](https://knowngood.sh/verify/webmcp) - Checks whether a website declares WebMCP tools and whether any tool registers when the page loads.
- [Latch](https://latch.tools/) - Turns a site's buttons, search and forms into actions for AI agents with one line of code.
- [LightSite](https://www.lightsite.ai/blog/what-is-google-webmcp-and-what-it-means-for-marketers) - Explains Google WebMCP and exposes business facts and product search to agents.
- [ProofOfCite](https://proofofcite.com/) - Live AI crawler, Cloudflare WAF 403, raw HTML, and /llms.txt diagnostic probe; agents can scan any public domain for crawler access and readability.
- [SCVD General Store](https://scvd.store/) - Evidence observatory for agentic commerce; agents can check A2A cards and purchase endpoints.
- [Signett](https://www.signett.ai/) - Agent-interface tooling for exposing and verifying product capabilities.
- [Site Passport](https://sitepassport.org/) - Free check of whether a website is ready for AI agents.
- [Turva](https://turva.dev/) - Agent-readiness audits for websites and APIs, plus Shopify checks.
- [UCP Playground](https://ucp.new/) - Explore the Universal Commerce Protocol with live Shopify catalog search.
- [Verpeak](https://verpeak.com/) - AI search visibility and 42-bot crawler readiness audit; agents can prefill the homepage audit form with a public domain via prefill_ai_readiness_audit.
- [WebMCP Checker](https://webmcp-checker.com/) - Audit whether a site is ready for AI agents and inspect its WebMCP info.
- [WebMCP Directory](https://webmcp.com/) - Explore agent-ready websites and Shopify stores; agents can search the directory and get a site's tools.
- [WebMCP Registry](https://webmcp-registry.dev/) - Public index for WebMCP tool contracts; agents can search tools and domains.
- [WebMCP Today](https://webmcp.today/) - Public beta registry of inspectable WebMCP packages.
- [WordLift AI Audit](https://audit.wordlift.io/) - AI visibility audit for websites; agents can start an audit with a single run-audit tool.

## Publications and personal sites

- [Aleksei Aleinikov](https://www.alekseialeinikov.com/en/tools) - Site of a cloud security engineer with free tools; agents can check a GCP IAM policy, pick GCP compute or a database, explain cron, analyze a JWT, and search and read the blog.
- [Cloudflare Blog: Browser Run](https://blog.cloudflare.com/browser-run-for-ai-agents/) - Cloudflare blog post about Browser Run that exposes a search tool to agents.
- [Cloverbase](https://cloverbase.com/) - Independent AI counsel for New Zealand boards; agents can read site info and search posts.
- [Halmob](https://halmob.com/contact) - Studio website; agents can list and read blog posts and navigate the site.
- [K12 Academics Research](https://research.k12academics.com/) - Sixteen State of Education 2026 reports; agents can search every chart figure by keyword or pull all figures from a single report.
- [Madrona](https://www.madrona.com/) - Venture capital firm website; agents can read company, insight and team pages.
- [nz365guy](https://nz365guy.com/) - Blog of a Microsoft AI MVP; agents can read site info and list and search posts.
- [StudioMeyer: WebMCP Reality Check](https://studiomeyer.io/en/blog/webmcp-reality-check-may-2026) - Analysis of the real-world status of WebMCP; agents can browse the portfolio.
- [Suganthan Mohanadasan](https://suganthan.com/) - Blog of an AI SEO consultant; agents can search and read posts.
- [TweakTown](https://www.tweaktown.com/) - Technology news and reviews; agents can search articles and look up pages.
- [Viet-Anh Nguyen](https://www.vietanh.dev/) - Personal site on building and evaluating AI systems; agents can search and read posts.

## Demos and playgrounds

- [AI Agent Text Editor](https://bandarra.me/apps/webmcp-text-editor/) - Text editor where agents read the editor state and use skills to edit documents.
- [Cadence](https://cadence-webmcp.ashrafahmed1232.workers.dev/) - Agent-native issue tracker built on WebMCP; agents can list, search and read issues.
- [Cesium Agent Lab](https://cesium-browser-agent.pages.dev/) - 3D globe sandbox where agents control the camera and the view through dozens of tools.
- [Codex Modeling Studio](https://codex-modeling-studio.openai.chatgpt.site/) - Browser workspace where agents author 3D scenes through tools.
- [Consequence](https://consequence-webmcp.ashrafahmed1232.workers.dev/) - Fictional high-stakes application where every field has a permission class, built on WebMCP.
- [Cubecade](https://cubecade.openai.chatgpt.site/) - Neon 3D color-cube puzzle that humans and agents solve together.
- [Fieldwork Beat Machine](https://fieldwork-beat-machine.openai.chatgpt.site/) - Twelve-voice drum machine and synth where agents load and edit projects.
- [Flight Booking Demo](https://webmcp-flight-demo.netlify.app/) - Flight search demo with a search_flights tool.
- [Kanban Board](https://webmcp-kanban-demo.vercel.app/) - Kanban demo where agents read the board and create cards.
- [Lumen Labs](https://www.persona-chat.dev/webmcp-slides.html) - Presentation demo where agents read the deck overview and slides.
- [Margin](https://margin-local-docs.openai.chatgpt.site/) - Private, local-first documentation editor where people and agents collaborate.
- [mario-ace-webmcp](https://mario-ace-webmcp.fly.dev/) - Run your own programs inside Super Mario Bros.: agents write code, press buttons, and read the screen and memory.
- [Open for Agents Demo](https://demo.openforagents.com/) - Declarative browser-agent actions demo; agents can read site info, post types and navigation.
- [Paperie](https://paperie-webmcp-greeting-cards.openai.chatgpt.site/) - Greeting-card studio where agents set the recipient and the message.
- [Parity](https://parity-webmcp.vercel.app/) - Booking demo for specialist care where the UI, a command palette and an agent share one state.
- [Relay](https://relay-webmcp.ashrafahmed1232.workers.dev/) - Operations console built on WebMCP where every UI action has a matching tool.
- [Respira Demo Studio](https://chatgpt-respira.instawp.site/) - WordPress demo where agents work with the site context through Respira tools.
- [Sema Playground](https://sema.run/) - Browser playground where agents read and write the editor.
- [simple-webmcp](https://emingure.github.io/simple-webmcp/demo/) - Small shop demo where agents search products and manage a cart.
- [Sunday Table](https://sundaytable.openai.chatgpt.site/) - Weekly meal planner where agents manage meal slots, recipes and groceries.
- [The Crossword Desk](https://crossword-desk-studio.openai.chatgpt.site/) - Crossword designer where agents set the puzzle title and add word candidates.
- [Try WebMCP by MergeSafe](https://mergesafe.dev/try-webmcp/) - Interactive hotel booking playground where agents can search hotels, check room availability and manage simulated reservations through six WebMCP tools.
- [Turnfeed](https://turnfeed.theodornengoy.chatgpt.site/) - Social feed with ChatGPT sign-in, hosted on ChatGPT Sites.
- [Verdant Market](https://verdant-market-grocery.openai.chatgpt.site/#home) - Neighborhood grocery demo where agents list departments and search products.
- [WanderNote](https://wandernote.openai.chatgpt.site/) - Travel planner where agents read and set trip details.
- [WebMCP Agent Skill demo](https://hadarge.github.io/webmcp-agent-skill/) - Agents can add notes, echo text, read the page time and send a test message through a toolname form.
- [WebMCP Blackjack](https://webmcp-blackjack.heejae.dev/) - Blackjack game where agents read the state and wait for phases.
- [WebMCP Challenge](https://webmcp-challenge.examples.workers.dev/) - Build and test WebMCP apps on Cloudflare for the OpenAI WebMCP Hackathon.
- [WebMCP Excalidraw Demo](https://shidh.in/demo/webmcp-excalidraw/) - Agents generate and validate Mermaid diagrams for Excalidraw.
- [WebMCP Flow](https://webmcp-flow.vercel.app/) - Flow diagram editor where agents add nodes and edges.
- [WebMCP Interactive Playground](https://raghav453.github.io/webmcp-interactive-playground/) - Explore fictional catalogue, documentation and availability tools, and prepare support drafts for local human review.
- [WebMCP Playground](https://webmcp.sh/) - Playground built on PGlite where agents navigate and read context.
- [WebMCP Store Demo](https://andreinwald.github.io/webmcp-demo/) - Demo shop where agents list store items, add them to the cart and show the cart.
- [WebMCP Travel](https://travel-demo.bandarra.me/) - Flight search demo with a searchFlights tool.
- [WebMCP zaMaker](https://googlechromelabs.github.io/webmcp-tools/demos/pizza-maker/) - Chrome Labs pizza builder where agents set size, style and toppings.
- [webmcp-tour](https://fboldo.github.io/webmcp-tour/demo/) - Guided-tour demo where agents list the page controls, highlight and explain one at a time, and wait for the user to interact.
- [WebMCPlet demo](https://jumpermcp.github.io/webmcplet/composio/) - Demo page that exposes a sample list through the list_sections, list_find and list_get tools; tested with ChatGPT's web UI.
- [Webroom](https://webroom.openai.chatgpt.site/) - Private browser photo editor with manual controls that agents can drive.
- [WordPress Playground](https://playground.wordpress.net/) - WordPress running in the browser; agents can execute PHP and send requests.
- [WSG WebMCP Experiment](https://mgifford.github.io/wsg-webmcp-experiment/) - Web Sustainability Guidelines experiment; agents can search guidelines and success criteria.

## FAQ

### How sites are verified

A browser opens the page with a small shim for `document.modelContext` installed before any script runs. Every tool the page registers is recorded, and a site is listed only when at least one tool or `toolname` form is found. The same check repeats weekly, and its results are the published dataset.

### Why a site is not detected

The check sees tools that register when the page loads. Tools created after a click, behind a login, on a deeper page or only in a browser with a special flag are missed. Register at least one tool on the page you submit, for example site search.

### Which browsers support WebMCP

Support is rolling out in Chromium-based browsers as an experiment, and the standard is still a proposal. The specification repository linked at the top has the current status. Outside browsers, [Diting](https://github.com/yinnho/diting) is an open-source headless engine for AI agents that implements WebMCP; its WPT results are in the list above.

### How to add a site

Open a pull request that adds one line to the right section. The contributing guide has the format and the rules.

## Contributing

Contributions are welcome. Read the [contribution guidelines](CONTRIBUTING.md) first.

More lists by the same maintainer: [Awesome GCP](https://github.com/LF3551/awesome-gcp) and [Awesome WireGuard](https://github.com/LF3551/awesome-wireguard). Maintained by [Aleksei Aleinikov](https://www.alekseialeinikov.com).
