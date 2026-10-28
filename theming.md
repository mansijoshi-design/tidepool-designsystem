# Theming

## What changes between themes

- Light mode uses shade `700` as the prevailing action shade; dark mode uses `600`. Both clear 3:1 on their grounds. In dark mode filled backgrounds carry near-black text (`foreground-on-emphasis`) to reduce glare.
- Interaction states move opposite ways: in light mode hover is darker than base (`teal-700` to `teal-800`); in dark mode lighter (`teal-600` to `teal-500`).
- Foregrounds in dark mode use shades `300`-`500` so text stays legible on dark grounds. Tags use `-200` fills with `-800` text in light and `-1000` fills with `-300` text in dark.

## Elevation in each theme

- Light: `background-default` and `background-raised` are white; `background-subtle` and `background-recessed` step down to `stone-100` and `stone-200`.
- Dark: surfaces closer to the light source are lighter. `background-recessed` is `stone-1200`, `background-default` is `stone-1100`, and `background-subtle` and `background-raised` share `stone-1000`. Separate a raised surface from the page with `shadow-*` and `border-default`, not tint alone.

## Opacity

- Opacity values are identical in both themes.

## Rules

- Switch themes with `data-theme="light"` or `data-theme="dark"` on a container; never swap primitives by hand.
- Never hard-code a hex in a component. If a semantic token is missing, add one.
