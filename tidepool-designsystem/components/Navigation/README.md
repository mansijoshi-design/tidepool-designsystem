Navigation helps people know where they are and move between areas. Components: Top bar, Tab bar (bottom), Tabs, plus the Empty state used when a destination has no content.

- Top bar `.tp-topbar`: `min-height` 56px, optional leading Icon button (Back) and trailing actions, title in `.tp-title` (18px); `.tp-flat` removes the divider for root screens, whose title uses `.tp-h1`. One screen title only.
- Tab bar `.tp-tabbar`: 3 to 5 destinations, each `.tp-tab-item` with a 24px Icon and a label (never icon alone). Current page uses `aria-current="page"`, `foreground-primary` and weight 600. Pin it to the bottom of the viewport on mobile.
- Tabs `.tp-tabs` / `.tp-tab`: switch views of the same content. Use `role="tablist"`, `role="tab"`, `aria-selected`. Selected has a 2px `border-primary` underline. Use for 2 to 5 sibling views, not for navigation between areas.
- Touch targets are at least 44px (tab items 48px). Keep the primary action out of the top bar; put one contained Button above the tab bar.
- Empty state `.tp-empty`: says what the area is for and gives one next step. Title may use `.tp-display`.
