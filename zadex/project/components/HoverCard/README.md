A preview shown when hovering a link.

## Usage

```ts
import { HlmOverlaysImports } from '@zadex/helm/overlays';
```

```html
<brn-hover-card>
  <button hlmBtn variant="link" brnHoverCardTrigger>@asha</button>
  <div *brnHoverCardContent class="zdx-popover">...</div>
</brn-hover-card>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Use it for optional previews.

## Don't

- Don't put essential information only here; touch has no hover.

## Accessibility

Supplementary content only.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-border-overlay, color-text-default, color-text-subtle |
| Space and size | space-12, space-16 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, shadow-overlay |
