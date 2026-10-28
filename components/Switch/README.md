Switches turn one setting on or off and apply immediately. The consumer provides the label and change handler; use `role="switch"`.

Props (match the Figma component): `checked` unchecked | checked; `state` default | hover | focused | disabled; `size` small (28 × 16) | medium (36 × 20); `label`, `showLabel`.

- Track: `radius-pill`. Off: `border-emphasis` (hover `foreground-subtle`) with a `background-default` knob. On: `background-primary` (hover `background-primary-hover`) with a `foreground-on-emphasis` knob on the right.
- Knob: 12 / 16px circle, 2px inset.
- Focus: 2px `border-primary` ring, 4px outside the track.
- Disabled: `background-subtle` track with a `border-default` outline and `foreground-disabled` knob.
- Use a checkbox when the choice is submitted with a form that has a Save step.
