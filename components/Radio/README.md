Radios let people choose exactly one option from a short set. The consumer provides the group label, options, value and change handler.

Props (match the Figma component): `checked` unchecked | checked; `state` default | hover | focused | disabled; `size` small (16px) | medium (20px); `label`, `showLabel`.

- Circle: `radius-pill`, 1px `border-emphasis` on `background-default`. Hover: `border-primary`.
- Checked: `background-primary` fill and border (hover `background-primary-hover`), 6 / 8px dot in `foreground-on-emphasis`.
- Focus: 2px `border-primary` ring, 4px outside the circle.
- Disabled: `background-subtle` with `border-default`; dot and label in `foreground-disabled`.
- Use 2 to 5 options visible together. A single option is a checkbox; 6 or more is a select. Arrow keys move within the group.
