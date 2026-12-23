A bounded scrolling region with a quiet scrollbar.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<ng-scrollbar hlmScrollArea aria-label="Versions" style="height: var(--size-180)">...</ng-scrollbar>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `ng-scrollbar[hlmScrollArea]` | no inputs | - |

## Do

- Name the region.

## Don't

- Don't nest scroll areas.

## Accessibility

Focusable so it scrolls by keyboard. Built on ngx-scrollbar, as in stock Spartan.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | space-12, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, ring-width-md |
