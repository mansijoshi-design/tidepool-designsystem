# Tidepool Brand Studio

A single-page tool where a client enters brand guidelines (primary and secondary colour, fonts, corners), describes what they need as a prompt or PRD, and gets on-brand Tidepool screens in Light and Dark. They can then ask for changes, undo, and download a screen.

## Files
- `template.html`: page HTML, CSS and the brand and brief steps (steps 1 and 2).
- `step3.js`: design step: screen planning, prompts, HTML sanitiser, preview, refine and undo, contrast and consistency checks.
- `import.js`, `import-ui.js`: "Already have a design system?" step. A browser port of `tools/design-audit` (audit and mapping): reads a pasted or uploaded CSS or tokens JSON, shows a score and top issues, prefills brand colour, second colour, font and corners, and offers the full mapping report and a compatibility CSS (the client's own variable names pointed at Tidepool tokens, declared on `[data-theme]` so Light and Dark follow). It also **repairs** the file: `TPImport.repair` rewrites the client's own rules onto Tidepool tokens (colours by role and context, spacing on the 4px scale, three radii, three shadows, heading sizes by level, fonts to `--font-sans`), marks guesses with CHECK, and reports a before and after score (after = tokens + components + the repaired rules). Class names are not changed; merging duplicate classes (several button styles) still needs a designer and markup changes. `tools/design-audit/sample/bad-system.repaired.css` is an example. The repair and compatibility CSS are browser-only for now; `map.py` does not produce it. It covers variables only: colours written straight into rules still need replacing from the report. Runs locally; nothing is uploaded. Keep in step with `tools/design-audit/audit.py` and `map.py`.
- `ref/`: example desktop and mobile screens and Material icon paths used as prompt exemplars.
- `build.py`: bundles everything, plus `css/tokens.css`, `css/components.css` and the component READMEs, into one `index.html`.
- `index.html`: the built page (generated; do not edit by hand).

## Rebuild
    python3 tools/brand-studio/build.py

Rebuild after any change to `css/` or the component READMEs so the Studio matches the library.

## Publish as an artifact
Publish `tools/brand-studio/index.html` with these capabilities:

    {"sample":{},"downloads":true,
     "db":{"rules":[{"path":"requests","read":"admin","write":"admin"},
                    {"path":"requests/{self}","read":"interact","write":"interact"}]},
     "user":{}}

- `sample`: designs screens using the viewer's own Claude usage (consent on first call). Without it the page falls back to "Copy request".
- `downloads`: saves a generated screen as HTML.
- `db` and `user`: "Send to designer" requests. Writing needs Contributor access.

## Rules it enforces
Generated HTML is sanitised: only `tp-*` classes from the library, no scripts, no one-off colours. Each screen is checked for contrast (WCAG AA, both themes), one primary button, and navigation consistent with the first screen.

## Known gaps
- Real model output has only been tested through the page's own flow; first drafts are thinner than hand-built boards.
- Layout quality, overlap and missing states are not checked.
- The donut chart has no `tp-sm` size, so the Studio overrides it in its own CSS.
