# Brand Studio (React) rules for Claude Code
- Read README.md first. The original is `../brand-studio`; port, do not rewrite behaviour, and keep its tests green (`npm test`).
- The client's screens use only `ds-*` classes from `src/lib/neutral.css` and `--ds-*` variables. Never use `tp-*` in anything drawn for a client. Tidepool CSS is only for the Studio's own UI.
- Output must be one HTML file (`npm run build`). Publish through the Artifact tool with capabilities `sample` (images), `downloads`, `db`, `user`.
- Honest copy: say what was read, what was guessed, what needs a designer. No score for a file that parsed to nothing.
- The reader is built against one real file, kept out of this repo. The test sample is fictional. Never commit client files here; add a second real example (locally) before generalising.
