A panel that slides in from an edge.

## Usage

```ts
import { HlmSheetImports } from '@zadex/helm/sheet';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<hlm-sheet side="right">
  <button hlmBtn variant="outline" hlmSheetTrigger>Edit profile</button>
  <div *hlmSheetPortal="let ctx" hlmSheetContent>
    <div hlmSheetHeader>
      <h2 hlmSheetTitle>Title</h2>
      <p hlmSheetDescription>What happens next.</p>
    </div>
    <div hlmSheetFooter>
      <button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button>
      <button hlmBtn (click)="ctx.close()">Confirm</button>
    </div>
  </div>
</hlm-sheet>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-sheet` | side, id, state, role, hasBackdrop, positionStrategy, scrollStrategy, restoreFocus, closeOnOutsidePointerEvents, attachTo, attachPositions, autoFocus, disableClose, aria-describedby, aria-labelledby, aria-label, aria-modal | - |
| `button[hlmSheetTrigger]` | side, id, type, brnDialogTriggerFor | - |
| `[hlmSheetPortal]` | class, context | - |
| `[hlmSheetContent]` | no inputs | - |
| `[hlmSheetHeader]` | no inputs | - |
| `[hlmSheetTitle]` | no inputs | - |
| `[hlmSheetDescription]` | no inputs | - |
| `[hlmSheetFooter]` | no inputs | - |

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
