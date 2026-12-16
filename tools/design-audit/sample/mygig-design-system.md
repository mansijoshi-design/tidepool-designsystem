# MyGIG Saudi Portal Redesign — Design System Documentation

_Auto-generated from the MyGIG Saudi Portal Redesign Figma file (`kDoQeDpauDiqPQjUPr1NUc`), `❖ Components` page and local variable collections. Generated for GIG Insurance KSA._

## Table of Contents
- [1. Design Tokens](#1-design-tokens)
  - [1.1 Color — Primitives](#11-color--primitives)
  - [1.2 Color — Semantic](#12-color--semantic)
  - [1.3 Spacing](#13-spacing)
  - [1.4 Border & Radius](#14-border--radius)
  - [1.5 Elevation / Shadow](#15-elevation--shadow)
  - [1.6 Typography](#16-typography)
- [2. Components](#2-components)

## 1. Design Tokens

### 1.1 Color — Primitives

Base color ramps (50–950). Semantic tokens below alias into these.

| family | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| primary | #f6f5f9 | #e9e6fa | #cdc7ef | #9e91e8 | #644de5 | #19058c | #280cca | #230e9b | #1c0d72 | #160c50 | #0f0935 |
| secondary | #f9f7f6 | #f6eeea | #e7d8d0 | #d6b6a3 | #c68d6c | #d28c64 | #a35c33 | #7e492a | #5e3822 | #42281a | #2c1b12 |
| neutral | #f7f7f8 | #efeff0 | #dadadd | #bab9c0 | #9391a1 | #78758a | #646076 | #4e4c5d | #3b3946 | #2b2932 | #1c1c22 |
| success | #f6f9f7 | #e8f7ee | #ccead7 | #9cddb4 | #5fd38a | #22c55e | #23b358 | #1f8a46 | #1a6636 | #144827 | #0e2f1a |
| error | #f9f5f5 | #f9e7e7 | #edc9c9 | #e49696 | #de5454 | #ef4444 | #c11515 | #941414 | #6d1212 | #4d0f0f | #330b0b |
| warning | #f9f8f5 | #faf2e6 | #efe0c8 | #e7c892 | #e4ac4e | #f59e0b | #c9830d | #9a660e | #724d0e | #50370c | #342409 |
| info | #f5f8f9 | #e6f3f9 | #c8e2ee | #94cce6 | #51b4e1 | #0ea5e9 | #118dc5 | #116e97 | #105270 | #0d3a4e | #0a2734 |
| pearl | #fefefe | #fcfcfc | #f7f7f8 | #f3f3f3 | #ededed | #e5e5e5 | #c3c3c3 | #a0a0a0 | #737373 | #454545 | #222222 |
| deep-blue | #f4f3f6 | #e9e7ed | #c7c3d2 | #9a93af | #625782 | #1f0f4d | #1a0d41 | #160b36 | #100827 | #090517 | #05020c |
| ocean | #f9fafe | #f2f4fc | #dfe4f9 | #c6cff4 | #a6b4ed | #8094e6 | #6d7ec3 | #5a68a1 | #404a73 | #262c45 | #131623 |
| sunrise | #fff8f7 | #fff1f0 | #ffdcd9 | #ffc0ba | #ff9d94 | #ff7366 | #d96257 | #b25147 | #803a33 | #4d231f | #26110f |
| seafoam | #f8fcfc | #f0faf8 | #daf2ee | #bce7e0 | #97dacf | #6bcaba | #5bac9e | #4b8d82 | #36655d | #203d38 | #101e1c |

### 1.2 Color — Semantic

Usage-oriented tokens. These are the tokens components should reference — never primitives directly.

**surface**

| token | value |
|---|---|
| `surface/default` | #f7f7f8 |
| `surface/pearl-subtle` | #fefefe |
| `surface/subtle` | #efeff0 |
| `surface/inverse` | #2b2932 |
| `surface/brand` | #19058c |
| `surface/brand-contrast` | #f7f7f8 |
| `surface/pearl` | #e5e5e5 |
| `surface/pearl-bg` | #f7f7f8 |
| `surface/deep-blue` | #1f0f4d |
| `surface/indigo` | #19058c |

**border**

| token | value |
|---|---|
| `border/default` | #dadadd |
| `border/strong` | #9391a1 |
| `border/brand` | #19058c |

**text**

| token | value |
|---|---|
| `text/default` | #2b2932 |
| `text/subtle` | #646076 |
| `text/tertiary` | #9391a1 |
| `text/inverse` | #f7f7f8 |
| `text/brand` | #280cca |

**brand**

| token | value |
|---|---|
| `brand/default` | #19058c |
| `brand/hover` | #280cca |
| `brand/active` | #230e9b |
| `brand/subtle` | #f6f5f9 |

**gig/primary**

| token | value |
|---|---|
| `gig/primary/bg-subtle` | #f6f5f9 |
| `gig/primary/bg-muted` | #e9e6fa |
| `gig/primary/bg-base` | #cdc7ef |
| `gig/primary/bg-emphasis` | #9e91e8 |
| `gig/primary/bg-strong` | #19058c |
| `gig/primary/bg-inverse` | #230e9b |
| `gig/primary/border-subtle` | #cdc7ef |
| `gig/primary/border-default` | #644de5 |
| `gig/primary/border-strong` | #280cca |
| `gig/primary/icon` | #19058c |
| `gig/primary/icon-on-strong` | #e9e6fa |
| `gig/primary/fg` | #280cca |
| `gig/primary/fg-strong` | #230e9b |
| `gig/primary/fg-subtle` | #644de5 |
| `gig/primary/on-bg-subtle` | #230e9b |
| `gig/primary/on-bg-strong` | #f6f5f9 |

**gig/secondary**

| token | value |
|---|---|
| `gig/secondary/bg-subtle` | #f9f7f6 |
| `gig/secondary/bg-muted` | #f6eeea |
| `gig/secondary/bg-base` | #e7d8d0 |
| `gig/secondary/bg-emphasis` | #d6b6a3 |
| `gig/secondary/bg-strong` | #d28c64 |
| `gig/secondary/bg-inverse` | #7e492a |
| `gig/secondary/border-subtle` | #e7d8d0 |
| `gig/secondary/border-default` | #c68d6c |
| `gig/secondary/border-strong` | #a35c33 |
| `gig/secondary/icon` | #d28c64 |
| `gig/secondary/icon-on-strong` | #f6eeea |
| `gig/secondary/fg` | #a35c33 |
| `gig/secondary/fg-strong` | #7e492a |
| `gig/secondary/fg-subtle` | #c68d6c |
| `gig/secondary/on-bg-subtle` | #7e492a |
| `gig/secondary/on-bg-strong` | #f9f7f6 |

**gig/accent**

| token | value |
|---|---|
| `gig/accent/ocean/bg-subtle` | #f9fafe |
| `gig/accent/ocean/bg-muted` | #f2f4fc |
| `gig/accent/ocean/bg-base` | #dfe4f9 |
| `gig/accent/ocean/bg-emphasis` | #c6cff4 |
| `gig/accent/ocean/bg-strong` | #8094e6 |
| `gig/accent/ocean/bg-inverse` | #5a68a1 |
| `gig/accent/ocean/border-subtle` | #dfe4f9 |
| `gig/accent/ocean/border-default` | #a6b4ed |
| `gig/accent/ocean/border-strong` | #6d7ec3 |
| `gig/accent/ocean/icon` | #8094e6 |
| `gig/accent/ocean/icon-on-strong` | #f2f4fc |
| `gig/accent/ocean/on-bg-subtle` | #5a68a1 |
| `gig/accent/ocean/on-bg-strong` | #f9fafe |
| `gig/accent/sunrise/bg-subtle` | #fff8f7 |
| `gig/accent/sunrise/bg-muted` | #fff1f0 |
| `gig/accent/sunrise/bg-base` | #ffdcd9 |
| `gig/accent/sunrise/bg-emphasis` | #ffc0ba |
| `gig/accent/sunrise/bg-strong` | #ff7366 |
| `gig/accent/sunrise/bg-inverse` | #b25147 |
| `gig/accent/sunrise/border-subtle` | #ffdcd9 |
| `gig/accent/sunrise/border-default` | #ff9d94 |
| `gig/accent/sunrise/border-strong` | #d96257 |
| `gig/accent/sunrise/icon` | #ff7366 |
| `gig/accent/sunrise/icon-on-strong` | #fff1f0 |
| `gig/accent/sunrise/on-bg-subtle` | #b25147 |
| `gig/accent/sunrise/on-bg-strong` | #fff8f7 |
| `gig/accent/seafoam/bg-subtle` | #f8fcfc |
| `gig/accent/seafoam/bg-muted` | #f0faf8 |
| `gig/accent/seafoam/bg-base` | #daf2ee |
| `gig/accent/seafoam/bg-emphasis` | #bce7e0 |
| `gig/accent/seafoam/bg-strong` | #6bcaba |
| `gig/accent/seafoam/bg-inverse` | #4b8d82 |
| `gig/accent/seafoam/border-subtle` | #daf2ee |
| `gig/accent/seafoam/border-default` | #97dacf |
| `gig/accent/seafoam/border-strong` | #5bac9e |
| `gig/accent/seafoam/icon` | #6bcaba |
| `gig/accent/seafoam/icon-on-strong` | #f0faf8 |
| `gig/accent/seafoam/on-bg-subtle` | #36655d |
| `gig/accent/seafoam/on-bg-strong` | #f8fcfc |

**gig/neutral**

| token | value |
|---|---|
| `gig/neutral/bg-subtle` | #f7f7f8 |
| `gig/neutral/bg-muted` | #efeff0 |
| `gig/neutral/bg-base` | #dadadd |
| `gig/neutral/bg-emphasis` | #bab9c0 |
| `gig/neutral/bg-strong` | #78758a |
| `gig/neutral/bg-inverse` | #4e4c5d |
| `gig/neutral/border-subtle` | #dadadd |
| `gig/neutral/border-default` | #9391a1 |
| `gig/neutral/border-strong` | #646076 |
| `gig/neutral/icon` | #78758a |
| `gig/neutral/icon-on-strong` | #efeff0 |
| `gig/neutral/fg` | #646076 |
| `gig/neutral/fg-strong` | #4e4c5d |
| `gig/neutral/fg-subtle` | #9391a1 |
| `gig/neutral/on-bg-subtle` | #4e4c5d |
| `gig/neutral/on-bg-strong` | #f7f7f8 |

**feedback/success**

| token | value |
|---|---|
| `feedback/success/bg-subtle` | #f6f9f7 |
| `feedback/success/bg-muted` | #e8f7ee |
| `feedback/success/bg-base` | #ccead7 |
| `feedback/success/bg-emphasis` | #9cddb4 |
| `feedback/success/bg-strong` | #22c55e |
| `feedback/success/bg-inverse` | #1f8a46 |
| `feedback/success/border-subtle` | #ccead7 |
| `feedback/success/border-default` | #5fd38a |
| `feedback/success/border-strong` | #23b358 |
| `feedback/success/icon` | #22c55e |
| `feedback/success/icon-on-strong` | #e8f7ee |
| `feedback/success/fg` | #23b358 |
| `feedback/success/fg-strong` | #1f8a46 |
| `feedback/success/fg-subtle` | #5fd38a |
| `feedback/success/on-bg-subtle` | #1f8a46 |
| `feedback/success/on-bg-strong` | #f6f9f7 |

**feedback/error**

| token | value |
|---|---|
| `feedback/error/bg-subtle` | #f9f5f5 |
| `feedback/error/bg-muted` | #f9e7e7 |
| `feedback/error/bg-base` | #edc9c9 |
| `feedback/error/bg-emphasis` | #e49696 |
| `feedback/error/bg-strong` | #ef4444 |
| `feedback/error/bg-inverse` | #941414 |
| `feedback/error/border-subtle` | #edc9c9 |
| `feedback/error/border-default` | #de5454 |
| `feedback/error/border-strong` | #c11515 |
| `feedback/error/icon` | #ef4444 |
| `feedback/error/icon-on-strong` | #f9e7e7 |
| `feedback/error/fg` | #c11515 |
| `feedback/error/fg-strong` | #941414 |
| `feedback/error/fg-subtle` | #de5454 |
| `feedback/error/on-bg-subtle` | #941414 |
| `feedback/error/on-bg-strong` | #f9f5f5 |

**feedback/warning**

| token | value |
|---|---|
| `feedback/warning/bg-subtle` | #f9f8f5 |
| `feedback/warning/bg-muted` | #faf2e6 |
| `feedback/warning/bg-base` | #efe0c8 |
| `feedback/warning/bg-emphasis` | #e7c892 |
| `feedback/warning/bg-strong` | #f59e0b |
| `feedback/warning/bg-inverse` | #9a660e |
| `feedback/warning/border-subtle` | #efe0c8 |
| `feedback/warning/border-default` | #e4ac4e |
| `feedback/warning/border-strong` | #c9830d |
| `feedback/warning/icon` | #f59e0b |
| `feedback/warning/icon-on-strong` | #faf2e6 |
| `feedback/warning/fg` | #c9830d |
| `feedback/warning/fg-strong` | #9a660e |
| `feedback/warning/fg-subtle` | #e4ac4e |
| `feedback/warning/on-bg-subtle` | #9a660e |
| `feedback/warning/on-bg-strong` | #f9f8f5 |

**feedback/info**

| token | value |
|---|---|
| `feedback/info/bg-subtle` | #f5f8f9 |
| `feedback/info/bg-muted` | #e6f3f9 |
| `feedback/info/bg-base` | #c8e2ee |
| `feedback/info/bg-emphasis` | #94cce6 |
| `feedback/info/bg-strong` | #0ea5e9 |
| `feedback/info/bg-inverse` | #116e97 |
| `feedback/info/border-subtle` | #c8e2ee |
| `feedback/info/border-default` | #51b4e1 |
| `feedback/info/border-strong` | #118dc5 |
| `feedback/info/icon` | #0ea5e9 |
| `feedback/info/icon-on-strong` | #e6f3f9 |
| `feedback/info/fg` | #118dc5 |
| `feedback/info/fg-strong` | #116e97 |
| `feedback/info/fg-subtle` | #51b4e1 |
| `feedback/info/on-bg-subtle` | #116e97 |
| `feedback/info/on-bg-strong` | #f5f8f9 |

### 1.3 Spacing

| token | value (px) |
|---|---|
| `space/0` | 0px |
| `space/1` | 4px |
| `space/2` | 8px |
| `space/3` | 12px |
| `space/4` | 16px |
| `space/5` | 20px |
| `space/6` | 24px |
| `space/8` | 32px |
| `space/10` | 40px |
| `space/12` | 48px |
| `space/16` | 64px |
| `space/20` | 80px |
| `space/24` | 96px |
| `space/28` | 120px |

### 1.4 Border & Radius

| token | value (px) |
|---|---|
| `border/none` | 0px |
| `border/thin` | 1px |
| `border/medium` | 2px |
| `border/thick` | 4px |
| `radius/none` | 0px |
| `radius/sm` | 4px |
| `radius/md` | 8px |
| `radius/lg` | 12px |
| `radius/xl` | 16px |
| `radius/2xl` | 24px |
| `radius/full` | 9999 (pill) |

### 1.5 Elevation / Shadow

| level | offset-x | offset-y | blur | spread | opacity |
|---|---|---|---|---|---|
| xs | 0px | 1px | 2px | 0px | 0.06 |
| sm | 0px | 2px | 4px | 0px | 0.08 |
| md | 0px | 4px | 12px | 0px | 0.10 |
| lg | 0px | 8px | 24px | 0px | 0.12 |
| xl | 0px | 20px | 48px | 0px | 0.16 |

### 1.6 Typography

**Typefaces**

- `typeface/primary`: Poppins
- `typeface/secondary`: Sources Sans Pro

**Font size / line-height scale**

| size token | px | matching line-height token | px |
|---|---|---|---|
| `size/xs` | 12px | `lineheight/xs` | 16px |
| `size/sm` | 14px | `lineheight/sm` | 20px |
| `size/base` | 16px | `lineheight/base` | 24px |
| `size/lg` | 18px | `lineheight/lg` | 28px |
| `size/xl` | 20px | `lineheight/xl` | 28px |
| `size/2xl` | 24px | `lineheight/2xl` | 32px |
| `size/3xl` | 30px | `lineheight/3xl` | 36px |
| `size/4xl` | 36px | `lineheight/4xl` | 40px |
| `size/5xl` | 48px | `lineheight/5xl` | 48px |
| `size/6xl` | 60px | `lineheight/6xl` | 60px |
| `size/7xl` | 72px | `lineheight/7xl` | 72px |

**Font weights**

- `weight/regular`: 400
- `weight/medium`: 500
- `weight/semibold`: 600
- `weight/bold`: 700
- `weight/extrabold`: 800

## 2. Components

_137 top-level components/component sets found on the `❖ Components` page. A handful with broken internal variant states are flagged and skipped below (Figma reported them as errored, likely due to mismatched variant properties across variants — worth an audit)._

### Quick Actions

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Label | -- |
| Sub title | text | -- | Sub text | -- |
| Show Sub text | boolean | -- | True | -- |
| Instance | instance swap | -- | 11089:316548 | -- |
| Type | variant | md-vertical • sm - vertical • horizontal • lg - vertical • lg-desktop • on hover • mobile | md-vertical | -- |

### coverage

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | fill • empty | fill | -- |

### Saved quote card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Unselected • Selected • renewal-selected • renewal - unselected | Selected | -- |

### icon

| property | type | value | default value | notes |
|---|---|---|---|---|
| Size | variant | 24 • 32 • 16 • md - 24 • md-32 • md-16 | 16 | -- |

### Drivers

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | male • Female • lg-men • lg-women | male | -- |

### Policy detail header

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • policy header + plate • Variant3 • Variant4 | Default | -- |

### cat-claims

| property | type | value | default value | notes |
|---|---|---|---|---|
| Instance | instance swap | -- | 167:1467 | -- |
| Text | text | -- | Claims | -- |
| Property 1 | variant | Selected • Unselected | Selected | -- |

### progress-container

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Variant2 • Variant3 | Default | -- |

### Policy Footer CTA

_No exposed properties (static component)._

### Covers

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Leading Icon | boolean | -- | True | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Show Title | boolean | -- | True | -- |
| Show Sub title | boolean | -- | True | -- |
| Title | text | -- | Title | -- |
| Sub Title | text | -- | Description | -- |
| Show Amount | boolean | -- | True | -- |
| Amount | text | -- | 3,200 | -- |

### Domain Label

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Label | -- |
| Show Domain Icon | boolean | -- | True | -- |
| Show Label | boolean | -- | True | -- |

### Domain Label + Badge

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Badge | boolean | -- | True | -- |

### Asset Label + Logo

| property | type | value | default value | notes |
|---|---|---|---|---|
| Asset Name | text | -- | Toyota Camry | -- |

### Domain Icon

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Motor • Travel • Health • Home • Pet | Motor | -- |

### illustrations

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | airplane • motor • e-card • accident • document • cancel policy • Type7 | motor | -- |

### Menu Item

| property | type | value | default value | notes |
|---|---|---|---|---|
| Chechbox | boolean | -- | False | -- |
| State | variant | On hover • Selected • Default • on hover - lg • Selected - lg | On hover | -- |
| Size | variant | Md • Lg | Md | -- |

### LOB Tabs 

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Motor • Travel • Health | Motor | -- |

### Policy Tabs

| property | type | value | default value | notes |
|---|---|---|---|---|
| Selected | variant | Tab 1 • Tab 2 • Tab 3 • Tab 4 | Tab 1 | -- |

### profile picture

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Customer • Non existing customer • Guest | Customer | -- |
| Size | variant | Md • Lg • Sm | Md | -- |

### faq-item

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | What is covered under my policy? | -- |
| Instance | instance swap | -- | 100:6401 | -- |
| Description | text | -- | Your premium is due on the 15th of every month. You can view your payment schedule and upcoming due dates in the 'Payments' section of your dashboard. We also offer automatic bank draft options for convenient monthly payments. | -- |
| Type | variant | Collapsed • Expanded | Collapsed | -- |
| Form | variant | Mobile • Desktop | Mobile | -- |

### Stepper

| property | type | value | default value | notes |
|---|---|---|---|---|
| Text | text | -- | 1 | -- |
| Type | variant | Default • Unselected | Default | -- |

### Checkbox

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | unchecked • checked | unchecked | -- |
| Size | variant | Sm • Md | Md | -- |

### article-row

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | How to file a claim | -- |
| Description | text | -- | Step-by-step guide | -- |
| Show Description | boolean | -- | True | -- |
| Instance | instance swap | -- | 100:6358 | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Leading Icon | instance swap | -- | 100:6348 | -- |

### Toggle

| property | type | value | default value | notes |
|---|---|---|---|---|
| Toggle | variant | off • on | on | -- |

### Language toggle

| property | type | value | default value | notes |
|---|---|---|---|---|
| Toggle | variant | English • Arabic | English | -- |

### filter-chips

| property | type | value | default value | notes |
|---|---|---|---|---|
| Leading Icon | instance swap | -- | 100:6242 | -- |
| Title | text | -- | Filter | -- |
| Show Title | boolean | -- | True | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Trailing Icon | instance swap | -- | 100:6242 | -- |
| Type | variant | Unselected • Selected | Selected | -- |

### Progress bar

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Expiring • Expired | Expiring | -- |
| LOB | variant | Motor • Travel | Motor | -- |
| Form | variant | Desktop • Mobile | Mobile | -- |

### car logo

| property | type | value | default value | notes |
|---|---|---|---|---|
| type | variant | 24 • 16 • 32 • 24 -with bg • 32 bg | 32 | -- |

### Search Bar

| property | type | value | default value | notes |
|---|---|---|---|---|
| Leading Icon | instance swap | -- | 100:6168 | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Trailing Icon | instance swap | -- | 100:6168 | -- |
| Show Trailing Icon | boolean | -- | False | -- |
| Type | variant | md • lg | md | -- |

### Pagination Inner

_No exposed properties (static component)._

### pagination label

| property | type | value | default value | notes |
|---|---|---|---|---|
| Page no. | text | -- | 1 | -- |
| Show Page number | boolean | -- | True | -- |
| Type | variant | Selected • Unselected | Selected | -- |

### step-type

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Type | -- |
| Type | variant | Completed • Pending | Completed | -- |

### Status

| property | type | value | default value | notes |
|---|---|---|---|---|
| Instance | instance swap | -- | 100:6401 | -- |
| Label | text | -- | Active | -- |
| Property 1 | variant | Default • lg | Default | -- |

### tabs

| property | type | value | default value | notes |
|---|---|---|---|---|
| State | variant | Unselected • Selected • Pressed • On hover | Unselected | -- |
| Form | variant | Mobile • Desktop | Mobile | -- |

### Component 3

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | pin • pin highighted • cluster | pin | -- |

### Emergency - Provider's Detail

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Frame • Provider Detail | Frame | -- |

### more actions

| property | type | value | default value | notes |
|---|---|---|---|---|
| Text | text | -- | Label | -- |
| Instance | instance swap | -- | 167:1390 | -- |
| State | variant | Default • Hover | Default | -- |

### Number Plate

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | b/w • colored • outline • no bg | b/w | -- |

### shield

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • lg | Default | -- |

### Radio

| property | type | value | default value | notes |
|---|---|---|---|---|
| Value | variant | Default • Checked | Checked | -- |

### Radio Field

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Description  | boolean | -- | True | -- |
| Label | text | -- | Label | -- |
| Description | text | -- | Description | -- |
| Show Label | boolean | -- | True | -- |
| State | variant | Default • Disabled | Default | -- |

### past policy

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Expanded • v2-collapsed | Expanded | -- |

### safety-instructions - Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Expanded • collapsed | Expanded | -- |

### Active Covers

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Collapsed • More | Default | -- |

### safety-instructions - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Expanded • collapsed | Expanded | -- |

### Driver Cards - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | D1 -collapsed • D1-expanded • D1 - collapsable - cancel policy • D1 - expandable - cancel policy • D2-collapsed • D2-expanded • D2 - collapsable -cancel policy • D2 -expandable - cancel policy | D1 -collapsed | -- |

### Driver Card. - Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| State | variant | Expanded • collapsed | collapsed | -- |
| Type | variant | Expired • Active | Active | -- |
| Driver | variant | D1 • D2 | D1 | -- |

### Active Covers

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Main Cover | boolean | -- | False | -- |
| Cover Name | text | -- | Medical | -- |
| Show Dropdown Arrow | boolean | -- | True | -- |
| Type | variant | expanded • collapsed | expanded | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Card / Dependent

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Collapsed • Expanded | Collapsed | -- |
| Dependent | variant | D1 • D2 | D1 | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Need attention

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Desktop • Mobile | Desktop | -- |
| State | variant | Default • Hover • Pressed | Default | -- |

### Need attention 

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | v1-hover • v2-hover • Variant4 | v1-hover | -- |

### LOB illustration 

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Health • Home • Travel | Home | -- |

### LOB illustration - mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Health • Home • Travel | Home | -- |

### Why Use MyGIG

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Mouse enter | Default | -- |

### Why Use MyGIG

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Mouse Enter | Default | -- |

### Portal feedback Banner

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Mouse enter | Default | -- |

### resume quotes

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • mouse enter | Default | -- |

### annotation / section / flag

_No exposed properties (static component)._

### annotation / card / header

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Host View | -- |

### annotation / flow heading

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Splash | -- |
| Inline | variant | False • True | False | -- |
| Form | variant | Desktop | Desktop | -- |

### annotation / flow badge

| property | type | value | default value | notes |
|---|---|---|---|---|
| -- | text | -- | # | -- |
| abc | text | -- | abc | -- |
| Type | variant | Number • Text | Number | -- |

### Dev Note

_No exposed properties (static component)._

### Desktop - Onboarding

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | health • motor • family | motor | -- |

### onboarding content

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Family policy content • Health policy content • Motor policy content | Motor policy content | -- |

### Overlay

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Variant2 | Default | -- |

### Onboarding

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Health • Family • Motor | Health | -- |

### mygig hero section

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Group 781 • Group 782 • Group 783 | Group 781 | -- |

### claim card-Rejected

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover • Pressed | Default | -- |
| Form | variant | Default • Desktop • Mobile | Desktop | -- |

### claim card-open

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover • Pressed | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### claim card-resolved

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover • Pressed | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### new policy

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • hover • Pressed • v3 | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Policy Card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • hover | Default | -- |

### quote card-open

| property | type | value | default value | notes |
|---|---|---|---|---|
| Quote Type | variant | Active • Expired | Active | -- |
| Form | variant | Desktop • Mobile | Mobile | -- |
| Animation Type | variant | Default • Pressed • Hover | Default | -- |

### Marketing Card - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Badge | boolean | -- | True | -- |
| Type | variant | Offers • Motor Product Cards • Health Product Card • Family Porduct Card • Travel Porduct Card | Offers | -- |

### Policy card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover | Default | -- |
| Form | variant | Default • Desktop • Mobile • Mobile 2 | Desktop | -- |

### Product-motor

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Insurance Type | boolean | -- | True | -- |
| Type | variant | motor • family • health | family | -- |

### Policy card 

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover | Default | -- |

### Card / Products

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Badges | boolean | -- | True | -- |
| Title | text | -- | Motor Insurance | -- |
| Subtitle | text | -- | Cover your vehicle, licensed and on the road in minutes. | -- |
| Type | variant | Hover • Default • Pressed | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Marketing Card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Description | text | -- | Promo ends July 1, 2026 | -- |
| Heading | text | -- | Enjoy up to 10% discount during this national Day!  | -- |
| Type | variant | sm • bg • md | sm | -- |

### Marketing Card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Motor • Health • Family • Type4 | Motor | -- |

### Cards/ Contact Card 

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Contact CTA Banner • Contact Details • Quick Actions • Support Channels | Contact Details | -- |
| Form | variant | Mobile • Desktop | Mobile | -- |

### Desktop - Right Sidebar

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Motor • Travel | Motor | -- |

### Sidebar - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Existing User • Guest • Non-existing | Existing User | -- |

### Mobile - Header

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | My Policies | -- |
| Show Notification | boolean | -- | True | -- |
| Show Hamburger | boolean | -- | True | -- |
| Show Call | boolean | -- | True | -- |
| Show Language | boolean | -- | True | -- |
| Show Logo | boolean | -- | True | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Show Title | boolean | -- | True | -- |
| Show Leading Icon2 | boolean | -- | False | -- |
| Type | variant | Logo header • Title header • Logo only • Dm • Guest • Hamburger Open | Logo header | -- |

### Desktop - Titles

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | My Policies  | -- |
| Show Title | boolean | -- | True | -- |
| Sub Title | text | -- | My Policies  | -- |
| Show Sub Title | boolean | -- | True | -- |
| Show Button | boolean | -- | True | -- |
| Leading Icon | instance swap | -- | 100:6360 | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Trailing Icon | instance swap | -- | 100:6358 | -- |
| Show Badge | boolean | -- | False | -- |
| Type | variant | Lg • Md • xL | Lg | -- |

### Desktop - Breadcrumb

| property | type | value | default value | notes |
|---|---|---|---|---|
| Text | text | -- | Home | -- |
| Show Home | boolean | -- | True | -- |
| Show My Policies | boolean | -- | True | -- |
| Show Toyota Camry | boolean | -- | True | -- |
| Show link 1 | boolean | -- | True | -- |
| Show link 2 | boolean | -- | False | -- |

### Nav - Menu Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Label | -- |
| Show Icons | boolean | -- | True | -- |
| Show Label | boolean | -- | True | -- |
| Show Trailing Icon | boolean | -- | False | -- |
| Instance | instance swap | -- | 100:6316 | -- |
| Type | variant | Default • no icon • with icon • selected • vertical selected • vertical unselected • on hover • sm-submenu • sm-hover | Default | -- |

### Bottom nav

| property | type | value | default value | notes |
|---|---|---|---|---|
| Instance | instance swap | -- | 10444:171971 | -- |
| Tab | variant | Home • Policies • Products • Claims • Emergency | Home | -- |
| State | variant | Non-Existing Customer • Existing Customer | Existing Customer | -- |

### navbar/Default

_No exposed properties (static component)._

### Footer

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • 2 | Default | -- |

### Nav - Menu Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Home | -- |
| Icons | instance swap | -- | 10444:171971 | -- |
| Type | variant | Unselected • Selected • Hover | Selected | -- |

### Navbar / Icons

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Alerts & feedback • Files • Finance & eCommerce • General • Security • Shopping cart | General | -- |
| State | variant | Default • Hover • Pressed | Default | -- |
| Form | variant | Mobile • Desktop | Desktop | -- |

### Nav - Menu Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Instance | instance swap | -- | 100:6316 | -- |
| Type | variant | Default • Hover | Default | -- |

### Quick Actions

| property | type | value | default value | notes |
|---|---|---|---|---|
| Description | text | -- | Never miss deadlines with reminders. | -- |
| Show Description | boolean | -- | True | -- |
| State | variant | Default • On hover | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Illustrations - Color

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | claims • documents • policy management • renewal • Get Quotes • customer support | policy management | -- |
| State | variant | Default • On hover | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Quick actions Illustrations

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Motor • Location • Policy • Surplus Request • Quotes • Notifications • login • Medical Provider • Contact • Customer Support • Accident • Secure Purchase • col-customer suport • col-claims • Driver | Motor | -- |
| State | variant | Default • Hover | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Quick Actions

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Roadside Help | -- |
| Show Title | boolean | -- | True | -- |
| Show Label | boolean | -- | True | -- |
| Label | text | -- | 24/7 assistance | -- |
| State | variant | Default • Hover | Default | -- |
| Type | variant | Motor | Motor | -- |
| Form | variant | Default • Desktop • Mobile | Default | -- |

### Roadside hotline

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Hover | Default | -- |

### Contact Police

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Hover | Default | -- |

### Contact Najm

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Hover | Default | -- |

### Accident Hotline

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Hover | Default | -- |

### quick-link-card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Branch locator-hover • Medical Providers • Medical Providers-hover • Claims • Claims-hover • Branch locator | Medical Providers | -- |

### call support

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Hover | Default | -- |

### email

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | email • email-hover | email | -- |

### locate branch

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | locate branch • locate branch - hover | locate branch | -- |

### Quick actions

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | default • Mouse enter | default | -- |

### Roadside

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Accident

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Quick Actions | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### E-card

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Hover • Default | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Documents

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Hover | Default | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Pictures

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Family • Motor • Health | Family | -- |
| State | variant | Default • On hover | Default | -- |

### Pictures

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Family • Motor • Health | Family | -- |
| State | variant | Default • On hover | Default | -- |

### V1 - product section

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Home Insurance | -- |
| Description | text | -- | Protect your property, contents and peace of mind. | -- |
| Form | variant | Mobile • Desktop | Desktop | -- |
| Type | variant | Default • Hover | Default | -- |

### Banner Images

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | 1 • 2 • 3 • Dashboard- family • Variant6 • family lg • family-sm • health lg • motor lg • sm-motor • Dashboard-health • Type12 | 1 | -- |

### Mask group

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | National Dat • Motor | Motor | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### Provider Map

| property | type | value | default value | notes |
|---|---|---|---|---|
| State | variant | Zoomed In • Zoomed Out | Zoomed Out | -- |

### Quote Card - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Default • Expired | Default | -- |

### Quote Card - Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Expiring • Expired • On hover | Expiring | -- |

### Claim Card - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | In progress • Resolved • Type3 | In progress | -- |

### Policy Card - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Show Number Platw | boolean | -- | True | -- |
| Type | variant | Expired • Active • Hover | Active | -- |

### Claim Card - Desktop 

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Resolved • Rejected • In progress | In progress | -- |

### Status check

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | sm-done • md-done • sm-in progress • md-in progress • sm-in complete • md-in complete • sm-rejected • md -Rejected | md-done | -- |

### Policy Card - Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | Default • Hover | Default | -- |

### carousel

| property | type | value | default value | notes |
|---|---|---|---|---|
| Property 1 | variant | travel • home • health | home | -- |

### bg banner

| property | type | value | default value | notes |
|---|---|---|---|---|
| Size | variant | Lg • Md • sm | Lg | -- |
| Form | variant | Desktop • Mobile | Desktop | -- |

### overlay

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | pattern • logo pattern • bg plain • one logo bg • mobile | pattern | -- |

### Button

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Button | -- |
| Leading Icon | instance swap | -- | 100:6174 | -- |
| Trailing Icon | instance swap | -- | 100:6358 | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Style | variant | Primary • Secondary • Outline • Ghost • Outline - Icon only • Secondary - Icon only • Primary - Icon only • Primary - Hover - Icon only • Secondary -- hover- Icon only • Outline-Hover- - Icon only • Outline -Disabled -  Icon only • Secondary - Disabled-- Icon only • Primary - Disabled -Icon only • Lg- Outline - Icon only • Ghost- dm | Primary | -- |
| Size | variant | SM • MD • LG • Xs • Md | SM | -- |
| State | variant | Default • Hover • Disabled • Pressed • Default - gold • Hover-gold | Default | -- |

### Input

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Label | -- |
| Placeholder | text | -- | Placeholder... | -- |
| Helper text | text | -- | Helper text goes here | -- |
| Show Helper Text | boolean | -- | True | -- |
| Show Leading Icon | boolean | -- | True | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Instance | instance swap | -- | 100:6319 | -- |
| Leading Icon | instance swap | -- | 100:6319 | -- |
| Size | variant | MD • LG | MD | -- |
| State | variant | Default • Focus • Filled • Disabled • Error | Default | -- |

### Select

| property | type | value | default value | notes |
|---|---|---|---|---|
| Trailing Icon | instance swap | -- | 100:6401 | -- |
| Show Trailing Icon | boolean | -- | True | -- |
| Size | variant | MD • LG | MD | -- |
| State | variant | Default • Open • Selected • Disabled • Error • Hover | Default | -- |

### Badge

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Brand | -- |
| Color | variant | Brand - Primary • Success • Error • Warning • Info • Neutral • Brand - Secondary | Brand - Primary | -- |
| Style | variant | Solid • Subtle • Outline | Solid | -- |
| Size | variant | SM • MD • LG | SM | -- |

### Checkbox

| property | type | value | default value | notes |
|---|---|---|---|---|
| Check | variant | Unchecked • Checked • Indeterminate | Unchecked | -- |
| State | variant | Default • Hover • Disabled | Default | -- |

### Alert

| property | type | value | default value | notes |
|---|---|---|---|---|
| Icon | instance swap | -- | 100:6310 | -- |
| Show Title | boolean | -- | True | -- |
| Show Icon | boolean | -- | True | -- |
| Show divider | boolean | -- | True | -- |
| Color | variant | Success • Error • Warning • Info | Success | -- |
| Style | variant | Subtle • Solid • Outline | Subtle | -- |

### Toggle

| property | type | value | default value | notes |
|---|---|---|---|---|
| Toggle | variant | On • Off | On | -- |
| State | variant | Default • Hover • Disabled | Default | -- |
| Size | variant | SM • MD | SM | -- |

### Components with existing errors (not documented)

These component sets returned a Figma API error ("Component set has existing errors") when reading property definitions — typically a sign of mismatched variant properties across variants. Worth auditing directly in Figma:

- Resolved Claims (Accordion)
- letter
- renew policy
- Need help
