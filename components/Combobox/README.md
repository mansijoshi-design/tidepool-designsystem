Comboboxes let people type to filter a long list and choose one option. The consumer provides the label, options, value, change handler and any helper or error message.

Props (match the Figma component): `size` small | medium | large; `status` default | danger | success; `state` default | hover | focused | open | filled | disabled; `label`, `showLabel`, `value`, `helperText`, `showHelperText`. The search icon, clear button and chevron are fixed.

- Same control as Select: 28 / 36 / 44px, `radius-md`, `border-emphasis`; focused and open add a 2px `border-primary` ring, 4px outside.
- Search icon `foreground-subtle` at rest, `foreground-default` when active; clear button shown when there is a value; chevron flips when open.
- The listbox is a Menu directly below the control: `background-raised`, `border-default`, `radius-lg`, `shadow-md`, same width. Matching text is bold. Show a "No results" row when nothing matches.
- Roles: `role="combobox"` with `aria-expanded` and `aria-activedescendant`; arrow keys move, Enter chooses, Escape closes.
- Use for 12 or more options. Fewer than 6: use Select.
