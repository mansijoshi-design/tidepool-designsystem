Buttons trigger actions. The consumer provides the label and the click handler.

Props (match the Figma component): `variant` contained | outlined | text; `color` neutral | primary | danger; `size` small | medium | large; `state` default | hover | pressed | focused | disabled. Optional `leadingIcon` and `trailingIcon`.

- Heights 28 / 36 / 44px. Radius `radius-md`. Label style `label`; sentence-case labels that start with a verb.
- Contained primary: `background-primary` (`-hover`, `-active`), label `foreground-on-emphasis`. Contained danger: `background-danger` with `-hover` and `-active`. Contained neutral: `background-neutral` (`-hover`, `-active`), `border-default`, `foreground-default`.
- Outlined: transparent, border `border-emphasis` (neutral), `border-primary` or `border-danger`; hover washes with `background-<color>-subtle`, pressed with `-subtle-active` (neutral: `background-subtle`, `background-recessed`).
- Text: no border, same washes as outlined.
- Disabled: `foreground-disabled`; contained keeps `background-subtle` with `border-default`; set the `disabled` attribute.
- Focus: 2px `border-primary` ring, 4px outside, on every variant.
- Icons are 20px and take the label color.
- One contained primary per view. Danger only for the final confirming step of a destructive action.
