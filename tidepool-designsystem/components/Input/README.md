Text inputs collect short text. The consumer provides the label, value, change handler and any helper or error message.

Props: `variant` outlined | filled; `size` small | medium | large; `status` default | danger | success; `state` default | hover | focused | filled | disabled | readonly. Optional label, helper text, `leadingIcon`, `trailingIcon`.

- Control heights 28 / 36 / 44px, `radius-md`, 1px border. Outlined: `background-default` with `border-emphasis`. Filled: `background-subtle` with `border-default`.
- Label above in `label` style, always visible. Placeholder `foreground-subtle`; it never replaces the label.
- Hover: `border-primary` (status colors tint the fill with `background-<status>-subtle`; filled uses `background-recessed`).
- Focus: 2px outline in the status color (`border-primary` by default), 4px outside, background `background-default`.
- Danger / success: `border-danger` / `border-success` and helper text in `foreground-danger` / `foreground-success` that says what to fix. Never color alone.
- Disabled: `foreground-disabled` on `background-subtle` (filled: `background-recessed`) with `border-default`. Readonly: no fill, dashed `border-default`, normal text.
