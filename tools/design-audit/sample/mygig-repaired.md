# MyGIG Saudi Portal Redesign — Design System Documentation, repaired

Health score: **48 to 98 out of 100.** This is your own design system with its faults fixed. Your token names, brand colour and structure are kept. Nothing was replaced.

## What was fixed

- **Contrast:** 14 colours adjusted so each text and background pair passes 4.5:1. Where light text sits on a strong fill, the fill is darkened and the text kept; brand and secondary fills are never changed, so their text is changed instead.
- **Colour ramps:** 3 ramps re-ordered from light to dark (primary, secondary, error).
- **Duplicate values:** 8 colour values were held by two or more tokens of the same role; each now has one source token and the rest are aliases. Same value across different roles (a white surface and white text) is left alone.
- **Components:** 110 component names from 133 definitions after merging duplicates and removing documentation items. 8 need a designer to name their variants.

## Contrast fixes

| Token | Before | After | Reason |
|---|---|---|---|
| `text/tertiary` | #9391a1 | #706e7a | on surface/default it was 2.9:1; now 4.7:1 |
| `gig/secondary/on-bg-strong` | #f9f7f6 | #323131 | on gig/secondary/bg-strong it was 2.6:1; now 4.7:1 |
| `gig/accent/ocean/bg-strong` | #8094e6 | #6170af | the gig/accent/ocean/on-bg-strong text on it was 2.8:1 (kept light); darkened to 4.5:1 |
| `gig/accent/sunrise/bg-strong` | #ff7366 | #b85349 | the gig/accent/sunrise/on-bg-strong text on it was 2.5:1 (kept light); darkened to 4.6:1 |
| `gig/accent/seafoam/bg-strong` | #6bcaba | #427d73 | the gig/accent/seafoam/on-bg-strong text on it was 1.9:1 (kept light); darkened to 4.6:1 |
| `gig/neutral/bg-strong` | #78758a | #716e82 | the gig/neutral/on-bg-strong text on it was 4.2:1 (kept light); darkened to 4.6:1 |
| `feedback/success/bg-strong` | #22c55e | #16823e | the feedback/success/on-bg-strong text on it was 2.1:1 (kept light); darkened to 4.6:1 |
| `feedback/success/fg` | #23b358 | #19813f | on feedback/success/bg-subtle it was 2.6:1; now 4.7:1 |
| `feedback/success/on-bg-subtle` | #1f8a46 | #1d8242 | on feedback/success/bg-subtle it was 4.1:1; now 4.6:1 |
| `feedback/error/bg-strong` | #ef4444 | #ce3a3a | the feedback/error/on-bg-strong text on it was 3.5:1 (kept light); darkened to 4.5:1 |
| `feedback/warning/bg-strong` | #f59e0b | #9d6507 | the feedback/warning/on-bg-strong text on it was 2:1 (kept light); darkened to 4.6:1 |
| `feedback/warning/fg` | #c9830d | #9d660a | on feedback/warning/bg-subtle it was 2.9:1; now 4.6:1 |
| `feedback/info/bg-strong` | #0ea5e9 | #0a77a8 | the feedback/info/on-bg-strong text on it was 2.6:1 (kept light); darkened to 4.7:1 |
| `feedback/info/fg` | #118dc5 | #0f79a9 | on feedback/info/bg-subtle it was 3.5:1; now 4.5:1 |

## Ramps

- **primary:** 500: #19058c to #280cca; 600: #280cca to #230e9b; 700: #230e9b to #19058c
- **secondary:** 400: #c68d6c to #d28c64; 500: #d28c64 to #c68d6c
- **error:** 400: #de5454 to #ef4444; 500: #ef4444 to #de5454

## Duplicate values now aliased

| Source token | Value | Aliases |
|---|---|---|
| `surface/default` | #f7f7f8 | `surface/pearl-bg`, `surface/brand-contrast` |
| `surface/brand` | #19058c | `surface/indigo` |
| `gig/primary/fg-strong` | #230e9b | `gig/primary/on-bg-subtle` |
| `gig/secondary/fg-strong` | #7e492a | `gig/secondary/on-bg-subtle` |
| `gig/neutral/fg-strong` | #4e4c5d | `gig/neutral/on-bg-subtle` |
| `feedback/error/fg-strong` | #941414 | `feedback/error/on-bg-subtle` |
| `feedback/warning/fg-strong` | #9a660e | `feedback/warning/on-bg-subtle` |
| `feedback/info/fg-strong` | #116e97 | `feedback/info/on-bg-subtle` |

## Left unchanged

- Brand colour `brand/default` is never altered.
- Spacing, radii, shadows and type sizes were already consistent, so they are kept as you defined them.
- Each fix above is a suggestion for a designer to confirm. Contrast fixes keep the colour's hue and move it toward black or white only as far as needed.

## Components (agent-friendly names)

| Name | Status | Variants to name |
|---|---|---|
| `mygig-quick-actions` | composed |  |
| `mygig-coverage` | composed |  |
| `mygig-saved-quote-card` | composed |  |
| `mygig-icon` | asset | 24, 32, 16 |
| `mygig-drivers` | composed |  |
| `mygig-policy-detail-header` | review | Variant3, Variant4 |
| `mygig-cat-claims` | mapped |  |
| `mygig-progress-container` | review | Variant2, Variant3 |
| `mygig-covers` | composed |  |
| `mygig-domain-label` | composed |  |
| `mygig-domain-label-badge` | composed |  |
| `mygig-asset-label-logo` | asset |  |
| `mygig-domain-icon` | asset |  |
| `mygig-illustrations` | asset | Type7 |
| `mygig-menu-item` | mapped-no-class |  |
| `mygig-lob-tabs` | mapped |  |
| `mygig-policy-tabs` | mapped |  |
| `mygig-profile-picture` | mapped |  |
| `mygig-faq-item` | composed |  |
| `mygig-stepper` | gap |  |
| `mygig-checkbox` | mapped |  |
| `mygig-article-row` | composed |  |
| `mygig-toggle` | mapped |  |
| `mygig-language-toggle` | mapped |  |
| `mygig-filter-chips` | mapped |  |
| `mygig-progress-bar` | mapped |  |
| `mygig-car-logo` | asset | 24, 16, 32 |
| `mygig-search-bar` | mapped |  |
| `mygig-pagination-label` | mapped-no-class |  |
| `mygig-step-type` | gap |  |
| `mygig-status` | mapped |  |
| `mygig-tabs` | mapped |  |
| `mygig-component-3` | gap |  |
| `mygig-emergency-provider-s-detail` | composed |  |
| `mygig-more-actions` | composed |  |
| `mygig-number-plate` | asset |  |
| `mygig-shield` | asset |  |
| `mygig-radio` | mapped |  |
| `mygig-radio-field` | mapped |  |
| `mygig-past-policy` | composed |  |
| `mygig-safety-instructions` | composed |  |
| `mygig-active-covers` | composed |  |
| `mygig-driver-cards` | composed |  |
| `mygig-driver-card` | review | D1, D2 |
| `mygig-card-dependent` | review | D1, D2 |
| `mygig-need-attention` | review | Variant4 |
| `mygig-lob-illustration` | asset |  |
| `mygig-why-use-my-gig` | composed |  |
| `mygig-portal-feedback-banner` | composed |  |
| `mygig-resume-quotes` | composed |  |
| `mygig-annotation-card-header` | excluded |  |
| `mygig-annotation-flow-heading` | excluded |  |
| `mygig-annotation-flow-badge` | excluded |  |
| `mygig-onboarding` | composed |  |
| `mygig-onboarding-content` | composed |  |
| `mygig-overlay` | asset | Variant2 |
| `mygig-mygig-hero-section` | asset | Group 781, Group 782, Group 783 |
| `mygig-claim-card-rejected` | composed |  |
| `mygig-claim-card-open` | composed |  |
| `mygig-claim-card-resolved` | composed |  |
| `mygig-new-policy` | review | v3 |
| `mygig-policy-card` | composed |  |
| `mygig-quote-card-open` | composed |  |
| `mygig-marketing-card` | review | Type4 |
| `mygig-product-motor` | composed |  |
| `mygig-card-products` | composed |  |
| `mygig-card-contact-card` | composed |  |
| `mygig-right-sidebar` | mapped-no-class |  |
| `mygig-sidebar` | mapped-no-class |  |
| `mygig-header` | mapped |  |
| `mygig-titles` | composed |  |
| `mygig-breadcrumb` | mapped-no-class |  |
| `mygig-nav-menu-desktop` | mapped |  |
| `mygig-bottom-nav` | mapped |  |
| `mygig-footer` | gap | 2 |
| `mygig-navbar-icons` | mapped |  |
| `mygig-illustrations-color` | asset |  |
| `mygig-quick-actions-illustrations` | asset |  |
| `mygig-roadside-hotline` | composed |  |
| `mygig-contact-police` | composed |  |
| `mygig-contact-najm` | composed |  |
| `mygig-accident-hotline` | composed |  |
| `mygig-quick-link-card` | composed |  |
| `mygig-call-support` | composed |  |
| `mygig-email` | composed |  |
| `mygig-locate-branch` | composed |  |
| `mygig-roadside` | composed |  |
| `mygig-accident` | composed |  |
| `mygig-e-card` | composed |  |
| `mygig-documents` | composed |  |
| `mygig-pictures` | asset |  |
| `mygig-v1-product-section` | composed |  |
| `mygig-banner-images` | asset | 1, 2, 3, Variant6, Type12 |
| `mygig-mask-group` | asset |  |
| `mygig-provider-map` | gap |  |
| `mygig-quote-card` | composed |  |
| `mygig-claim-card` | review | Type3 |
| `mygig-status-check` | mapped |  |
| `mygig-carousel` | gap |  |
| `mygig-bg-banner` | asset |  |
| `mygig-button` | mapped |  |
| `mygig-input` | mapped |  |
| `mygig-select` | mapped |  |
| `mygig-badge` | mapped |  |
| `mygig-alert` | mapped |  |
| `mygig-policy-footer-cta` | composed |  |
| `mygig-pagination-inner` | mapped-no-class |  |
| `mygig-annotation-section-flag` | excluded |  |
| `mygig-dev-note` | excluded |  |
| `mygig-navbar-default` | mapped |  |
