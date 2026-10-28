# Motion

Motion is part of the system, never one-off CSS. Tokens: `duration-fast` 120ms, `duration-base` 240ms, `duration-slow` 480ms, `ease-out`, `ease-in-out`.

| Class | Use |
| --- | --- |
| `tp-enter` | One element rises and fades in on load. |
| `tp-stagger` | Put on a parent: its direct children enter one after another. |
| (default) | Buttons, icon buttons, tab items and tappable list rows scale to 97% when pressed. |
| `tp-card tp-hero` | One emphasized card per screen (primary background). |

Rules
- Motion explains change (something appeared, something grew). It never loops or decorates.
- Use `tp-stagger` on lists and card groups, `tp-enter` on a single hero. One entrance per screen region.
- All animation is switched off under `prefers-reduced-motion`; content must be complete without it.
- Not built: count-up numbers (needs JS and number formatting), page transitions, gesture-driven motion.
