# Brand Studio (React)

Repairs a client's design system, then draws and designs with it. React + TypeScript + Vite, built into **one HTML file** so it can be published as a Claude artifact (keeps the `sample`, `downloads` and `db` runtime capabilities). The original single-file version is in `../brand-studio` and stays until this one has everything.

```
npm install
npm run dev      # local
npm test         # reader and repair, against a fictional client sample
npm run build    # dist/index.html, one self-contained file
npm run pack     # build, then dist/artifact.html: page content only, for the Artifact tool
```

## Status
| Piece | State |
|---|---|
| Markdown design-system reader, repair, manifest | Moved as-is from `../brand-studio` (`src/lib/tpMd.js`, `tpImport.js`), tested (`src/test`) |
| Import step, downloads, screenshot look-reading | Done (`src/components/Import.tsx`) |
| Sample screen from repaired tokens (neutral layer) | Done (`src/components/Preview.tsx`, `src/lib/neutral.css`) |
| Brand read from the file (colour, font, corners) | Used through the repaired tokens. The old brand form and presets (for clients with no design system) are not ported |
| Design step: prompt or PRD, plan and generate screens, refine, undo, download, checks | Done (`src/components/Design.tsx`, `src/lib/prompt.ts`, `sanitize.ts`, `checks.ts`), tested with a stand-in for Claude; not yet run against the real model |
| CSS and tokens-JSON import | Not ported (original Studio only) |
| Bullet-style markdown (colours as lists) | Not supported in either version. Needs a real example file |

## How it works
1. `analyseMarkdown(text)` parses token and component tables (built against a Figma-style markdown export), audits, repairs the client's own tokens in place (contrast, ramp order, same-role duplicates) and builds an agent-friendly component manifest (`<client>-<name>`).
2. `result.bridge(traits)` turns the repaired tokens into `--ds-*` variables. `neutral.css` has no look of its own; tabs, cards, buttons, nav and tables follow `data-*` traits read from screenshots (or defaults).
3. Tidepool's own CSS is used only for the Studio's chrome, never for the client's screens.

## Rules carried over
- Never alter the client's brand colour. Suggest, do not assert: every repair is for a designer to confirm.
- A file the reader cannot parse must say so and change nothing.
- Load Google Fonts only for the client's font; the page may run offline-blocked.
