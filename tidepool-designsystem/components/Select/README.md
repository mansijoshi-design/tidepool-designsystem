Selects let people choose one option from a short list. The consumer provides the label, options, value, change handler and any helper or error message.

Props (match the Figma component): `variant` outlined | filled; `size` small | medium | large; `status` default | danger | success; `state` default | hover | focused | open | filled | disabled. Optional `showLabel`, `showHelperText`, `leadingIcon`. The chevron is fixed: down when closed, up when open.

- Control heights 28 / 36 / 44px; radius `radius-md`; border `border-emphasis` (filled: `border-default` on `background-subtle`). Placeholder `foreground-subtle`; selected value `foreground-default`.
- Hover: `border-primary`. Focused and open: `border-primary` plus a 2px ring, 4px outside.
- Danger and success use `border-danger` / `border-success` with helper text in the matching foreground; helper text explains the fix, never color alone.
- Disabled: `foreground-disabled` on `background-subtle` with `border-default`.
- The open menu is a Menu: `background-raised`, `border-default`, `radius-lg`, `shadow-md`, 4px below the control, same width.
- Use for 4 to 12 options. Fewer: radio buttons. More: a searchable field. Never for actions; use a menu.
