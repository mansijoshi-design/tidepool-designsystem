Avatars identify a person, account or category with initials, an icon or a photo. Markup: `span.tp-avatar` with 1 to 2 letters, a 20px Icon, or an `<img alt="">`.

- Size `sm` 24 | default 40 | `lg` 56. Always a circle (`radius-pill`).
- Tone: neutral by default; `violet`, `magenta`, `coral`, `olive` or `cobalt` use the tag token pairs, so text always meets 4.5:1 in Light and Dark. Pick tone by category or person and keep it stable.
- An avatar is decoration beside a name: do not use it as the only label. Give a standalone one an `aria-label`.
- Props: `size`; `tone`; `content` initials|icon|image.
