A small panel anchored to a button, for extra controls or detail.

## Usage

```ts
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<brn-popover sideOffset="4">
  <button hlmBtn brnPopoverTrigger>Display settings</button>
  <div *brnPopoverContent="let ctx" class="zdx-popover">...</div>
</brn-popover>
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
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, shadow-overlay |
