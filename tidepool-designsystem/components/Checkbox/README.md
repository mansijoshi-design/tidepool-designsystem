Checkboxes select one or more items, or turn one option on or off. The consumer provides the label and change handler.

Props: `checked` unchecked | checked | indeterminate; `state` default | hover | focused | disabled; `size` small (16) | medium (20); optional label.

- Box `radius-sm`, 1px border. Unchecked: `background-default` with `border-emphasis`, hover `border-primary`.
- Checked and indeterminate: `background-primary` (hover `-hover`) with a `foreground-on-emphasis` mark.
- Focus: 2px `border-primary` ring, 4px outside. Disabled: `background-subtle`, `border-default`, `foreground-disabled`.
- Use a native `input type=checkbox` with a label; set `indeterminate` through the property. For exclusive choices use radio buttons.
