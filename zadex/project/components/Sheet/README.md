A panel that slides in from an edge.

## Usage

```ts
import { HlmOverlaysImports } from '@zadex/helm/overlays';
```

```html
<brn-sheet side="right">
  <brn-sheet-overlay class="zdx-overlay" />
  <button hlmBtn brnSheetTrigger>Edit</button>
  <div *brnSheetContent="let ctx" class="zdx-sheet" data-side="right">...</div>
</brn-sheet>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Use it for side tasks that keep page context.

## Don't

- Don't nest sheets.

## Accessibility

Modal dialog behaviour with focus trap.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-pressed, color-background-raised, color-text-default, color-text-subtle |
| Space and size | space-10, space-16, space-24, space-48, space-6 |
| Shape, type and depth | font-sans, font-size-lg, font-size-md, font-weight-medium, line-height-lg, line-height-md, radius-full, radius-xl, shadow-overlay |
