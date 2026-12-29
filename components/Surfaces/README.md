Surfaces express depth through background tokens and shadows. The consumer provides the content. Components: Surface, Card, Dialog, Menu (with Menu item), Tooltip, Divider.

- Surface `elevation`: recessed `background-recessed`; default `background-default` + `border-default`; subtle `background-subtle`; raised sm / md / lg `background-raised` + `border-default` + `shadow-sm|md|lg`, all `radius-lg`.
- Card `variant` outlined | raised | subtle | tinted | hero, `padding` compact (`space-3`) | default (`space-4`) | comfortable (`space-6`), `status` default | success | danger; optional media and actions (Button instances). Raised uses `shadow-sm`, hero uses `shadow-md`.
- Dialog `size` small 400 | medium 560 | large 720; `status` default | danger. `shadow-lg` with a backdrop; header, body, footer with one primary action. Trap focus, close on Escape, return focus.
- Menu: `background-raised`, `shadow-md`, `radius-lg`. Menu item `color` default | danger, `state` default | hover | selected | disabled; optional leading and trailing icons.
- Tooltip: `background-raised`, `shadow-sm`, optional title and leading / trailing icons. Shown on focus as well as hover; never the only source of information.
- Divider: 1px `border-default`, horizontal or vertical.
- Never add a shadow to a non-floating surface. Never nest a raised card inside a raised card.

- Tooltip placement: `top`, `bottom`, `left` or `right`; a 12 × 6px arrow sits on the opposite side of the bubble and shares its fill and `border-default`. Shadow tokens follow the active theme (`shadow-sm|md|lg`).

## Card states (added)
- `tp-selectable`: a Card that holds a Radio or Checkbox. The chosen card gets a primary border and tint. Use it for option lists.
- `tp-tinted`: a primary-tinted Card for a tip or a key idea.
- `tp-success` / `tp-danger`: result states for an outlined Card (a quiz answer, say). Always add a word and an icon. Do not combine them with `tp-tinted` or `tp-hero`.
- `tp-hero`: the one emphasized Card on a screen. Buttons, Progress, Donut and Stat inside it adjust automatically.

## Which Card to use
- Most content: outlined. Floating above the page: raised. Quiet, supporting content: subtle. A tip: tinted. The first thing to notice: hero, once per screen.
- A plain area without a title is a Surface. A message about something that happened is an Alert.
