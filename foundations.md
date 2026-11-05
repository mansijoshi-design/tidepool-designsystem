# Foundations

## Type

- Three families: Figtree for interface text (`sans`), Fraunces for display headlines (`display`, set through `--font-display` so a brand can replace it), JetBrains Mono for code (`mono`). All three load from Google Fonts; the stacks fall back to system fonts.
- Use `display-xl` and `display-lg` for marketing and hero headlines only. Product screens use `heading-lg` and `heading-md`.
- `body` (14px) is the default. Use `body-lg` for long reading. `caption` is for helper text and metadata, never for essential instructions.
- `stat` (Figtree 600, 36/42, tabular numerals) is for one key figure on a screen; `stat-sm` is 24/32. Use it instead of `display-*` for numbers.
- Weight carries hierarchy: 400 for text, 600 for labels and headings. Do not use other weights.
- Line length: keep reading text under about 70 characters.

## Spacing

- A 4px base with ten steps (`space-1` to `space-12`). Use the scale; do not invent in-between values.
- Related things sit close (`space-2`, `space-3`); separate groups with `space-6` or more.
- Control padding is `space-2` by `space-4`; card and alert padding is `space-4`; page gutters are `space-8`.

## Radius

- `radius-sm` tags and checkboxes, `radius-md` buttons, inputs and alerts, `radius-lg` cards and modals, `radius-pill` pills and status dots.
- Nested corners: the inner radius is the outer radius minus the padding between them.

## Shadows

- Only for floating surfaces. See the elevation section of the README.
