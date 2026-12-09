# AGENTS.md

Instructions for AI coding agents working on **Awesome WebMCP Sites**. Human contributors: see [CONTRIBUTING.md](CONTRIBUTING.md), which has the same rules.

This list collects live websites whose page registers WebMCP tools **when it loads** (`document.modelContext.registerTool()` / `provideContext()`, or a form with a `toolname` attribute).

## Adding an entry

Most pull requests add one entry. A bot checks it and merges it automatically when every check passes, so follow these rules exactly:

**The change**
- Edit only `README.md`. Add **exactly one line**; don't remove, reorder or reformat existing lines.
- One entry per pull request.

**The line**
```markdown
- [Name](https://example.com/) - Description.
```
- Put it under an existing `##` section that fits. Don't use these sections: **Contents**, **Why list your site**, **Add your site**, **Check your site**, **FAQ**, **Contributing**.
- Add the line in **alphabetical order by name** (case-insensitive) inside the section.

**The description**
- Say what an agent can do on the site with its tools.
- 20 to 220 characters, starting with a capital letter and ending with a period.
- Don't start it with the entry's name.
- No promotional wording. These words fail the check: best, #1, number one, ultimate, revolutionary, leading, amazing, fastest, cheapest, coupon, discount, free trial.
- No star counts, badges or emoji in the line.

**The link**
- A plain `https://` URL, with no tracking or affiliate parameters (`utm_*`, `ref`, `ref_src`, `aff`, `affiliate`, `via`, `fbclid`, `gclid`).
- The page at the URL must register at least one WebMCP tool on load. A headless browser opens it with a recording shim and lists the tools it finds. Tools that appear only after a click, on another page or behind a login are not seen, so submit a page where a tool registers on load.
- One entry per site: the site must not already be listed.

**The pull request**
- Its author's GitHub account must be at least 30 days old for the automatic merge.
- In the description, say what the entry is and why it fits.
- If the author of the pull request built the resource or works for its vendor, say so.
- If an AI agent prepared the pull request, say so too.

## Check before opening the pull request

```bash
npm ci
node --test .github/scripts/validate-pr.test.mjs
npx awesome-lint
npx playwright-core install chromium && node .github/scripts/detect.mjs https://the-site.example/page
```

## Don't

- `_site/`, `sites.json` and `report.md` are built by workflows and aren't in the repository. Don't add or edit them.
- Don't change workflows, scripts or other entries in the same pull request as a new entry.
- Don't add several entries or rewrite descriptions in bulk. Fixes to existing entries are welcome as separate pull requests and get a manual review.

## What happens next

The bot comments with a table of checks. If all pass, the pull request is merged within minutes and the entry appears on the searchable list. If something fails, the comment says what; fix it and push again, or wait for a manual review.
