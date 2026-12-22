A bottom panel that can be dragged closed.

## Usage

```ts
import { HlmOverlaysImports } from '@zadex/helm/overlays';
```

```html
<brn-drawer direction="bottom">
  <brn-drawer-overlay class="zdx-overlay" />
  <button hlmBtn brnDrawerTrigger>Open</button>
  <div *brnDrawerContent="let ctx" class="zdx-drawer">...</div>
</brn-drawer>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Prefer it on small screens.

## Don't

- Don't depend on dragging; give a button too.

## Accessibility

Modal dialog behaviour; Escape closes.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-pressed, color-background-raised, color-text-default, color-text-subtle |
| Space and size | space-10, space-16, space-24, space-48, space-6 |
| Shape, type and depth | font-sans, font-size-lg, font-size-md, font-weight-medium, line-height-lg, line-height-md, radius-full, radius-xl, shadow-overlay |
