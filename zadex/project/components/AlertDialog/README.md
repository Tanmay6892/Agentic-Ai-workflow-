A dialog that needs an explicit answer before anything else.

## Usage

```ts
import { HlmOverlaysImports } from '@zadex/helm/overlays';
```

```html
<brn-alert-dialog>
  <brn-alert-dialog-overlay class="zdx-overlay" />
  <button hlmBtn brnAlertDialogTrigger>Remove</button>
  <div *brnAlertDialogContent="let ctx" class="zdx-dialog">...</div>
</brn-alert-dialog>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Name the consequence.

## Don't

- Don't use it for routine confirmations; offer undo.

## Accessibility

Role alertdialog; clicking outside does not dismiss it.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-background-scrim, color-border-overlay, color-text-default, color-text-subtle |
| Space and size | space-12, space-16, space-24, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-lg, font-size-md, font-weight-medium, line-height-lg, line-height-md, radius-xl, shadow-overlay |
