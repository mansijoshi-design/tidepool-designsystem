Alerts communicate status inside a page. The consumer provides the title, message and, optionally, an action and a dismiss handler.

Props: `variant` subtle | outlined | filled; `color` neutral | primary | success | warning | danger; optional title, action, dismiss and icon.

- Radius `radius-md`, padding `space-4`, icon 20px.
- Subtle: `background-<color>-subtle` (neutral: `background-subtle`), no border; icon, title and action in `foreground-<color>`; message in `foreground-default`.
- Outlined: `background-default` with `border-<color>` (neutral: `border-default`).
- Filled: `background-<color>` (neutral: `background-neutral`) with `foreground-on-emphasis` text.
- Always an icon and a title or word; color alone never signals status. Use `role="alert"` for errors that appear after an action, `role="status"` otherwise.
- No shadow: alerts sit on the page.
