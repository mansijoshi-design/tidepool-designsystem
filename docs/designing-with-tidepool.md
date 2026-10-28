# Designing with Tidepool

How anyone on the team can turn an idea into a screen that follows the design system.

## The flow
1. **Design.** Describe the screen to Claude in Claude Design and pick the Tidepool design system. You get clickable screens in Light and Dark.
2. **Review.** Check the screens against `patterns.md` (one primary action, labels above fields, status with an icon and a word).
3. **Build.** Ask Claude Code to build the screen in this repo. It reads `CLAUDE.md` and `AGENTS.md`, links the two stylesheets and uses the `tp-*` classes.
4. **Pull request.** Claude Code opens a pull request. A designer or developer reviews it before it merges.

## Prompt starters
- "Design a mobile notes app: list, edit, delete confirmation and empty state. Use Tidepool."
- "Build the Edit note screen from the design as `screens/edit-note.html`. Use only the `tp-*` classes."
- "Check this screen against `AGENTS.md` and list anything that breaks a rule."

## Rules to remember
- Semantic tokens only; no raw hex, no one-off shadows.
- One contained primary Button per screen. Danger only for the final confirming step.
- Touch targets are at least 44px on mobile; design at 390px wide first.
- Every screen must work in Light and Dark (`data-theme` on `<body>`).
- Missing a component? Say so. Do not improvise it.

## Known gaps
List item, avatar, stat number style, date picker, toast and charts are not in the library yet. See the examples for how far the current set goes: `examples/notes-app.html`, `examples/expense-app.html`.
