A small panel anchored to a button, for extra controls or detail.

## Usage

```ts
import { HlmPopoverImports } from '@zadex/helm/popover';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<hlm-popover sideOffset="4" align="start">
  <button hlmBtn variant="outline" hlmPopoverTrigger>Display settings</button>
  <div *hlmPopoverPortal hlmPopoverContent>...</div>
</hlm-popover>
```

## API

| Input | Values | Default |
|---|---|---|
| align | start, center, end | center |
| sideOffset | number | 0 |
| state | open, closed | closed |

## Do

- Keep it to a few controls.

## Don't

- Don't put long forms or critical decisions in it; use a dialog.

## Accessibility

Opens from a button, Escape or an outside click closes it, and focus returns.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-border-overlay, color-text-default, color-text-subtle |
| Space and size | space-12, space-16 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, shadow-overlay, size-288 |
