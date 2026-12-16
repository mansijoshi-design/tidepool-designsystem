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

## Mapping (`map.py`)
    python3 tools/design-audit/map.py client.css --md mapping.md --json mapping.json --brand brand-inputs.json

Proposes, for each client colour (per use: text, fill, border, hover), spacing value, radius, font size, shadow and component, the Tidepool token or component it should become, with a confidence (high, medium or low) and a note. It also extracts the **brand inputs** (primary, secondary, font, corner radii) to enter in the Brand Studio, which derives the hover, active and subtle shades and checks contrast in Light and Dark.

Rules it applies:
- White text on a fill becomes `foreground-on-emphasis`; pale tints become `*-subtle` of their hue.
- Red, green and amber hues map to danger, success and warning; a second cool hue becomes a tag and chart slot, never a button.
- A warning colour used as a button fill is flagged (Tidepool allows one primary button).
- Spacing snaps to the 4px scale, radii to sm, md and lg, font sizes to 12, 14, 18 and 24, shadows by blur to sm, md and lg.
- Several button or card classes doing the same job collapse into one component with variants.

Limits: mappings are SUGGESTED and a designer confirms them. Colours are judged by hue and lightness, so brand colours near a status hue (for example an orange brand) can map to the wrong role. Only the light theme is mapped, and a client's own dark rules are skipped.
