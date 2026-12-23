# Zadex Design System

A light, minimal foundation for product interfaces. Token values and semantic naming are adapted from Zendesk Garden (`@zendeskgarden/react-theming` 9.16.1, Apache License 2.0). Zadex is not affiliated with Zendesk and uses none of its logos or product colours.

**Status:** version 0.1, foundations only. Components come next.

## Rules for AI agents

1. Use only tokens defined here. Never write a raw hex value or an off-scale size.
2. Choose colour by purpose: `color-background-*`, `color-text-*`, `color-border-*`. Do not use primitives such as `color-blue-700` directly in UI.
3. Text on any `color-background-*-strong` fill is `color-text-on-strong`.
4. Input and control edges use `color-border-strong`.
5. Read each token's usage note before picking it. If nothing fits, say so instead of inventing a token.

## Naming grammar

`category-property-variant`, lowercase, hyphenated.

| Category | Pattern | Example |
|---|---|---|
| Semantic colour | `color-{background,text,border}-{role}-{strength}` | `color-background-danger-subtle` |
| Primitive colour | `color-{hue}-{step}` | `color-blue-700` |
| Shadow colour | `color-shadow-{size}` | `color-shadow-md` |
| Space | `space-{pixels}` | `space-12` |
| Size scales | `{category}-{sm,md,lg}` | `radius-md`, `icon-size-md` |
| Type style | `{body,display,heading,code}-{size}` | `body-md` |

Roles: `action`, `success`, `warning`, `danger`, `neutral`. Strength: `subtle` (tint) or `strong` (solid); no suffix means the base.

## Colour

Blue marks interaction. Green, yellow and red signal status. Kale is product chrome. Text needs 4.5:1 contrast and control edges 3:1. Never rely on colour alone.

## Type, space and shape

System fonts. `body-md` for body copy, `heading-*` for headings. Spacing: 2, 4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48. Radius: `radius-lg` for controls and menus, `radius-xl` for cards.

## Icons

Phosphor Icons 2.1.1, regular weight (MIT licence). Default `icon-size-md`. In React use `@phosphor-icons/react`; icons inherit the text colour. Icon-only buttons need an accessible label. A starter set of 24 is in the Icons group, inked in grey-900.

## Components

70 Angular components covering every entry on spartan.ng/components: brain or Angular CDK for behaviour where a primitive exists, a Zadex helm layer and token-bound CSS for everything else. Each has its own guide. Source is in `components/src/`; use the `hlm` selectors rather than restyling native elements. Each guide imports from `@zadex/helm/<file>`, so add the tsconfig path `"@zadex/helm/*": ["./components/src/*"]` (point it at wherever you copy the source). Calendar, Date picker and Slider work with `formControl` and `ngModel`. `components/bundle.js` is a compiled demo build for previews.

- Forms: Button, Autocomplete, Combobox, Native select, Input group, Input OTP, Label, Slider, Toggle, Toggle group, Button group, Calendar, Date picker, Questionnaire, Input, Textarea, Select, Checkbox, Radio group, Switch, Field, Dropdown menu.
- Feedback: Alert, Toast, Dialog, Popover, Tooltip, Progress, Skeleton, Alert dialog, Sheet, Drawer, Hover card, Spinner.
- Navigation: Tabs, Breadcrumb, Pagination, Sidebar nav, App shell, Command, Context menu, Menubar, Navigation menu.
- Data and content: Table, Card, Badge, Avatar, Accordion, Description list, Timeline, Empty state, Filter bar, Page header, Aspect ratio, Carousel, Chart, Code block, Collapsible, Data table, Item, Kbd, Resizable, Scroll area, Separator.
- Conversation: Attachment, Bubble, Marker, Message, Message scroller, Trace.

Built on the same libraries as stock Spartan: Chart on TanStack Charts, Data table on TanStack Table, Scroll area on ngx-scrollbar. Code block has no syntax highlighting, as in stock Spartan. Toast is Sonner, Empty state is Empty, Sidebar nav is Sidebar.

Accessibility: automated axe checks (WCAG 2.2 AA rules) pass for all 70 components in light and dark, and no component scrolls sideways at 320px. Animation switches off with reduced-motion settings. Screen readers have not been tested by hand.

State colours come from `color-background-hover`, `-pressed` and the `-strong-hover` / `-strong-pressed` tokens. Focus rings use `color-border-focus`. Control heights use `control-height-*`.

## Component style: Vega

Every component, present and future, follows Spartan's Vega style, bound to Zadex tokens.

- Controls are `control-height-md` (36px) by default, `space-10` side padding, `radius-lg`, medium 14px text.
- Outline buttons, inputs and cards carry `shadow-control`. Menus use `shadow-overlay` and `color-border-overlay`.
- Focus: `color-border-focus` border plus a `ring-width-md` ring in `color-ring-focus`.
- Destructive actions use a soft fill (`color-background-danger-subtle`) with danger text.
- Disabled: 48% opacity.
- Inputs are 36px with 10px padding; checkbox 16px with `radius-md`; badge 20px pill (`radius-full`); card and dialog `radius-xl` with `space-24` padding.

Two deliberate differences from stock Vega, for contrast: the primary button darkens on hover instead of fading, and input, checkbox, radio and switch edges use `color-border-strong`.
