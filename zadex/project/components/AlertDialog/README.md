A dialog that needs an explicit answer before anything else.

## Usage

```ts
import { HlmAlertDialogImports } from '@zadex/helm/alert-dialog';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<hlm-alert-dialog>
  <button hlmBtn variant="outline" hlmAlertDialogTrigger>Remove member</button>
  <div *hlmAlertDialogPortal="let ctx" hlmAlertDialogContent>
    <div hlmAlertDialogHeader>
      <h2 hlmAlertDialogTitle>Title</h2>
      <p hlmAlertDialogDescription>What happens next.</p>
    </div>
    <div hlmAlertDialogFooter>
      <button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button>
      <button hlmBtn (click)="ctx.close()">Confirm</button>
    </div>
  </div>
</hlm-alert-dialog>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-alert-dialog` | id, state, role, hasBackdrop, positionStrategy, scrollStrategy, restoreFocus, closeOnOutsidePointerEvents, attachTo, attachPositions, autoFocus, disableClose, aria-describedby, aria-labelledby, aria-label, aria-modal | - |
| `button[hlmAlertDialogTrigger]` | brnAlertDialogTriggerFor, id, type, brnDialogTriggerFor | - |
| `[hlmAlertDialogPortal]` | class, context | - |
| `[hlmAlertDialogContent]` | no inputs | - |
| `[hlmAlertDialogHeader]` | no inputs | - |
| `[hlmAlertDialogTitle]` | no inputs | - |
| `[hlmAlertDialogDescription]` | no inputs | - |
| `[hlmAlertDialogFooter]` | no inputs | - |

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
