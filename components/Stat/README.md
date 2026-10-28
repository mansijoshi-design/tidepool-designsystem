A Stat shows one important number with a label. Markup: `.tp-stat` > `.tp-stat-label`, `.tp-stat-value`, optional `.tp-stat-note`.

- Value uses the `stat` type style (Figtree 600, 36 / 42; `.tp-sm` 24 / 32) with tabular numerals so figures line up. Do not use `display-*` for numbers; Fraunces is for headlines.
- Label above in `caption`, `foreground-subtle`. Note below for a change or context ("12% less than September"); color it with `.tp-success` or `.tp-danger` only with words or a sign.
- Place a Stat on a subtle Card for emphasis. At most 2 or 3 per row on mobile.
- Props: `size` default|small; `label`; `value`; `note`; `noteStatus` default|success|danger.
