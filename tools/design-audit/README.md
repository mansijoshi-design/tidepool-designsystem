# Design system audit (prototype)

Step one of "fix the client's design system first". Reads a client's CSS or tokens JSON and measures how far it is from a structured system, before any UI is generated.

    python3 tools/design-audit/audit.py client.css --md report.md --json report.json

Needs only Python 3. It never edits the client's files.

## What it measures
| Area | What is counted |
|---|---|
| Colour | distinct colours in one theme, colours written straight into rules, groups of very close colours |
| Naming | colour variables named by role (primary, danger, border) vs appearance (blue, grey3) |
| Spacing | distinct spacing values, and how many are off a 4px grid |
| Type and shape | font sizes, corner radii, shadows |
| Contrast | text and background pairs below 4.5:1 (disabled controls and dark rules are skipped) |
| Dark mode | whether any dark theme exists |
| Components | which of 23 common components have styles, and parallel versions of one component |

Every finding is tagged **MEASURED** (counted from the file) or **SUGGESTED** (a judgement for a designer to confirm).

## Calibration
- `sample/bad-system.css` (deliberately messy): about 21 / 100.
- Tidepool's own `css/tokens.css` + `css/components.css`: about 91 / 100. It also flags one real contrast finding in Tidepool (`.tp-day-mark`, 4.1:1).

## Known limits
- It reads CSS and tokens JSON only. Figma files are not read.
- Component detection is by class-name hints, so unusual names are missed.
- Colour groups can include intentional tints (for example pale status backgrounds), so treat them as prompts, not errors.
- Contrast uses colours it can resolve from the file; gradients, images and inherited backgrounds are not checked.
- The score weights are a first guess, not a standard.

## Next
Mapping (their tokens to Tidepool's names) and generating the repaired, branded token set come after this step.
