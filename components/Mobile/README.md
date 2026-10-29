# Mobile frame and page rhythm

Every phone screen is `<div class="tp-app tp-mobile">`. It adds the safe areas: `space-12` at the top, and extra space under the Tab bar and Action bar for the home indicator.

| Class | Use |
| --- | --- |
| `tp-page` | The scrolling content area. Gutters `space-4`, sections `space-6` apart. |
| `tp-section` | One group of content. Its parts are `space-3` apart. |
| `tp-section-head` | Heading row; put a text Button at the right for "See all". |
| `tp-actionbar` | The bottom area for the screen's one primary Button, with an optional text Button under it. |
| `tp-surface-tinted` | A primary-tinted band, for a welcome stage or a highlight area. |

Order of a screen: Top bar, `tp-page` (sections), then `tp-actionbar`, then Tab bar when the screen has one.
