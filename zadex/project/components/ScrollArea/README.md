A bounded scrolling region with a quiet scrollbar.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<div hlmScrollArea aria-label="Versions" style="height: 180px">...</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Name the region.

## Don't

- Don't nest scroll areas.

## Accessibility

Focusable so it scrolls by keyboard. Uses native scrollbars.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default |
| Space and size | space-12, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, ring-width-md |
