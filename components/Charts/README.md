# Charts

Two charts, both CSS and SVG with no library. Always give the chart `role="img"` with an `aria-label` summary, and show the numbers in text next to it (a List for a donut, the value label for a bar).

## Bar chart
`<div class="tp-bars" role="img" aria-label="Spending this week"><div class="tp-bar tp-selected" style="--value:62"><span class="tp-bar-value">SAR 620</span><span class="tp-bar-fill"></span><span class="tp-bar-label">Mon</span></div> ...</div>`
- `--value` is data (0 to 100, relative to the tallest). One bar is `tp-selected` (primary, value label shown); the rest are neutral.

## Donut chart
`<div class="tp-donut"><svg viewBox="0 0 36 36" role="img" aria-label="Spending by category"><circle class="tp-donut-track" cx="18" cy="18" r="15.9155"/><circle class="tp-donut-seg tp-olive" cx="18" cy="18" r="15.9155" pathLength="100" style="--len:40;--off:0"/></svg><div class="tp-donut-center">...Stat...</div></div>`
- `--len` is the segment's share (0 to 100); `--off` is the total of the shares before it. Segment hues are violet, magenta, coral, olive, cobalt (chart use is allowed for secondary hues). Match each segment to a List row with the same Avatar hue.
- Not built: line charts, axes, tooltips, legends. Use a List as the legend.
