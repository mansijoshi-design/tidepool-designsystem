# Harborline Portal Redesign — Design System Documentation

_Fictional client, invented for tests. No real client data. It is deliberately imperfect: some text colours fail contrast, one ramp is out of order and components are duplicated._

## 1. Design Tokens

### 1.1 Color — Primitives

| family | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| primary | #f1f8f5 | #dcefe6 | #b9dfce | #8bc8ae | #57aa89 | #0b5d44 | #2f8c6b | #0a4f3a | #08402f | #063024 | #041f17 |
| secondary | #fdf5ef | #fae6d6 | #f4caa9 | #eca873 | #e58a47 | #d9702a | #b85a1f | #91461a | #6d3616 | #4b2611 | #2e170a |
| neutral | #f7f8f8 | #eceeee | #d6dada | #b5bbbb | #8d9595 | #6c7575 | #566060 | #434b4b | #313838 | #222828 | #151919 |

### 1.2 Color — Semantic

**surface**

| token | value |
|---|---|
| `surface/default` | #f7f8f8 |
| `surface/subtle` | #eceeee |
| `surface/inverse` | #222828 |
| `surface/brand` | #0b5d44 |

**border**

| token | value |
|---|---|
| `border/default` | #d6dada |
| `border/strong` | #8d9595 |
| `border/brand` | #0b5d44 |

**text**

| token | value |
|---|---|
| `text/default` | #222828 |
| `text/subtle` | #566060 |
| `text/tertiary` | #8d9595 |
| `text/inverse` | #f7f8f8 |
| `text/brand` | #0a4f3a |

**brand**

| token | value |
|---|---|
| `brand/default` | #0b5d44 |
| `brand/contrast` | #f7f8f8 |

**feedback/success**

| token | value |
|---|---|
| `feedback/success/bg-subtle` | #eef8f0 |
| `feedback/success/bg-strong` | #34a853 |
| `feedback/success/border-default` | #cfe9d5 |
| `feedback/success/fg` | #2c9148 |
| `feedback/success/on-bg-subtle` | #1c6130 |
| `feedback/success/on-bg-strong` | #eef8f0 |

**feedback/error**

| token | value |
|---|---|
| `feedback/error/bg-subtle` | #fbf0ef |
| `feedback/error/bg-strong` | #e0483e |
| `feedback/error/border-default` | #f3cfcc |
| `feedback/error/fg` | #c2362d |
| `feedback/error/on-bg-subtle` | #8a231c |
| `feedback/error/on-bg-strong` | #fbf0ef |

**feedback/warning**

| token | value |
|---|---|
| `feedback/warning/bg-subtle` | #fdf6e7 |
| `feedback/warning/bg-strong` | #e8a317 |
| `feedback/warning/border-default` | #f6e0ae |
| `feedback/warning/fg` | #c08510 |
| `feedback/warning/on-bg-subtle` | #7d560a |
| `feedback/warning/on-bg-strong` | #fdf6e7 |

**feedback/info**

| token | value |
|---|---|
| `feedback/info/bg-subtle` | #eef5fb |
| `feedback/info/bg-strong` | #3a8fd6 |
| `feedback/info/border-default` | #cbe0f2 |
| `feedback/info/fg` | #2f78b5 |
| `feedback/info/on-bg-subtle` | #1e5078 |
| `feedback/info/on-bg-strong` | #eef5fb |

### 1.3 Spacing

| token | value (px) |
|---|---|
| `space/0` | 0px |
| `space/1` | 4px |
| `space/2` | 8px |
| `space/3` | 12px |
| `space/4` | 16px |
| `space/6` | 24px |
| `space/8` | 32px |
| `space/12` | 48px |

### 1.4 Border & Radius

| token | value (px) |
|---|---|
| `radius/none` | 0px |
| `radius/sm` | 4px |
| `radius/md` | 8px |
| `radius/lg` | 12px |
| `radius/full` | 9999 (pill) |

### 1.5 Elevation / Shadow

| level | offset-x | offset-y | blur | spread | opacity |
|---|---|---|---|---|---|
| sm | 0px | 2px | 4px | 0px | 0.08 |
| md | 0px | 4px | 12px | 0px | 0.10 |
| lg | 0px | 8px | 24px | 0px | 0.12 |

### 1.6 Typography

**Typefaces**

- `typeface/primary`: Nunito Sans

**Font size / line-height scale**

| size token | px | matching line-height token | px |
|---|---|---|---|
| `size/sm` | 14px | `lineheight/sm` | 20px |
| `size/base` | 16px | `lineheight/base` | 24px |
| `size/2xl` | 24px | `lineheight/2xl` | 32px |

**Font weights**

- `weight/regular`: 400
- `weight/semibold`: 600

## 2. Components

### Button

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Button | -- |
| Leading Icon | instance swap | -- | 1:1 | -- |
| Type | variant | Primary • Secondary • Link | Primary | -- |
| Size | variant | Sm • Md • Lg | Md | -- |
| State | variant | Default • Mouse enter • Disabled | Default | -- |

### Input

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | Label | -- |
| State | variant | Default • Focus • Error | Default | -- |

### Checkbox

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | unchecked • checked | unchecked | -- |
| Size | variant | Sm • Md | Md | -- |

### Checkbox

| property | type | value | default value | notes |
|---|---|---|---|---|
| Check | variant | Unchecked • Checked • Indeterminate | Unchecked | -- |

### Toggle

| property | type | value | default value | notes |
|---|---|---|---|---|
| Toggle | variant | off • on | on | -- |

### Alert

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Success • Error • Info | Info | -- |

### Badge

| property | type | value | default value | notes |
|---|---|---|---|---|
| Label | text | -- | New | -- |
| Color | variant | Neutral • Success | Neutral | -- |

### Tabs

| property | type | value | default value | notes |
|---|---|---|---|---|
| State | variant | Default • Active | Default | -- |

### Booking Card - Desktop

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Trip | -- |

### Booking Card - Mobile

| property | type | value | default value | notes |
|---|---|---|---|---|
| Title | text | -- | Trip | -- |

### Stepper

| property | type | value | default value | notes |
|---|---|---|---|---|
| Text | text | -- | 1 | -- |
| Type | variant | Default • Unselected | Default | -- |

### Ferry illustration

| property | type | value | default value | notes |
|---|---|---|---|---|
| Type | variant | Day • Night | Day | -- |
