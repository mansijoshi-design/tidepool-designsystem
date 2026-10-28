Tags label status or category. The consumer provides the label text and, for removable tags, the dismiss handler.

Props: `variant` subtle | outlined | filled; `color` neutral | primary | success | warning | danger | violet | magenta | coral | olive | cobalt; `size` small | medium | large; `shape` rounded | pill. Optional `leadingIcon` and dismiss.

- Heights 20 / 24 / 32px. Radius `radius-sm` (rounded) or `radius-pill`. Icons 12 or 16px.
- Status colors use semantic tokens (`background-<status>-subtle`, `foreground-<status>`); filled uses `background-<status>` with `foreground-on-emphasis`.
- Secondary hues use `tag-background-<hue>` and `tag-foreground-<hue>` only; outlined uses the foreground for the border, filled swaps the pair. Hues have no meaning by themselves: keep one category per hue across the product.
- One to three words. A dismiss control needs an accessible name such as "Remove Design".
