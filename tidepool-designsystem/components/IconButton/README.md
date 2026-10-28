Icon buttons trigger one action with an icon and no visible label. The consumer provides the icon, an accessible name (`aria-label`) and the click handler.

Props (match the Figma component): `variant` contained | outlined | text; `color` neutral | primary | danger; `size` small | medium | large; `state` default | hover | pressed | focused | disabled; `icon` (swappable, 20px).

- Square: 28 / 36 / 44px. Padding `space-1` / `space-2` / `space-3`. Radius `radius-md`. Same fills, borders and washes as Button, so both read as one family.
- Large (44px) is the touch size; use it on touch devices. Keep 8px between neighbouring icon buttons.
- Disabled: `foreground-disabled`; contained keeps `background-subtle` with `border-default`.
- Focus: 2px `border-primary` ring, 4px outside, on every variant.
- Use well-known icons only. Add a tooltip when the icon is not obvious. Use Button when a label fits.
