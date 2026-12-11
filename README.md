# VCF Orchestrator Guide

A free, open cookbook for **VCF Operations Orchestrator 9.x**, written by Mayank ([@imtrinity94](https://github.com/imtrinity94)) and Claude.

**Read it:** https://imtrinity94.github.io/vcf-orchestrator-guide/

## Status

| Chapter | Status |
|---|---|
| 1. Getting Orchestrator running | Draft, in review |
| 2. Configuring the appliance | Draft, in review |
| 3. Visual programming | Draft, in review |
| 4. Scripting and environments | Draft, in review |
| 5. Working with plug-ins | Draft, in review |
| 6. Content lifecycle | Draft, in review |
| 7. Advanced operations | Draft, in review |
| 8. Orchestrator in VCF | Draft, in review (8.1–8.10) |
| 9. Designing solutions that last | Draft, in review (9.1–9.6) |

## Working on the book

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

Pages live in `src/content/docs/`. Each recipe is an `.mdx` file that uses these components:

| Component | Use |
|---|---|
| `<Recipe type="ready \| how \| works \| more \| see">` | The five recipe sections, drawn on the workflow line |
| `<Figure n="1.4" caption="…" src="screenshots/ch01/fig-1-4.png" />` | A numbered figure. Leave out `src` to show a "Screenshot to capture" slot |
| `<ThenNow then="…" now="…" />` | What changed since vRO 5.5–7 |
| `<Verify>…</Verify>` | A statement that still needs checking in a lab |

### Naming sample content

Example workflows, actions and other Orchestrator objects in the book use one neutral convention:

| Object | Convention | Example |
|---|---|---|
| Action module | `com.vcfguide.chapterN` | `com.vcfguide.chapter3` |
| Workflow folder | `VCF Orchestrator Guide/Chapter N` | `VCF Orchestrator Guide/Chapter 3` |
| Configuration / resource folder | `VCF Orchestrator Guide/Chapter N` | — |

Orchestrator JavaScript samples are plain ES5.1.

### Adding a screenshot

1. Capture it as described in the figure's slot (see `SHOTLIST.md`).
2. Save it as `public/screenshots/ch01/fig-1-4.png`.
3. Add `src="screenshots/ch01/fig-1-4.png"` to that `<Figure>`.

Pushing to `main` deploys the site via GitHub Actions.

### Marking new content

Give every new page an `added:` date in its frontmatter (`added: 2026-11-30`). For a new section inside an older page, put `<New since="2026-11-30" />` in its heading (import it from `src/components/New.astro`). A **New** pill then shows in the sidebar and by the title. It disappears after 10 days, or as soon as a page with a later `added:` date is published. The rule is in `src/lib/new-content.ts`, and the site rebuilds daily so the pills expire on time.

## Licence

Text: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Code samples: MIT. See [LICENSE](LICENSE). Not affiliated with or endorsed by Broadcom.
