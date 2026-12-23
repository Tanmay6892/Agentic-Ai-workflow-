A preview shown when hovering a link.

## Usage

```ts
import { HlmHoverCardImports } from '@zadex/helm/hover-card';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<hlm-hover-card>
  <button hlmBtn variant="link" hlmHoverCardTrigger>@asha</button>
  <div *hlmHoverCardPortal hlmHoverCardContent>...</div>
</hlm-hover-card>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-hover-card` | no inputs | - |
| `[hlmHoverCardTrigger]` | showDelay, hideDelay, animationDelay, sideOffset, align, brnHoverCardTriggerFor | - |
| `[hlmHoverCardPortal]` | no inputs | - |
| `[hlmHoverCardContent]` | no inputs | - |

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
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, shadow-overlay, size-288 |
