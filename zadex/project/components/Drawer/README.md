A bottom panel that can be dragged closed.

## Usage

```ts
import { HlmDrawerImports } from '@zadex/helm/drawer';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<hlm-drawer direction="bottom">
  <button hlmBtn variant="outline" hlmDrawerTrigger>Open drawer</button>
  <div *hlmDrawerPortal="let ctx" hlmDrawerContent>
    <div hlmDrawerHandle></div>
    <div hlmDrawerHeader>
      <h2 hlmDrawerTitle>Title</h2>
      <p hlmDrawerDescription>What happens next.</p>
    </div>
    <div hlmDrawerFooter>
      <button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button>
      <button hlmBtn (click)="ctx.close()">Confirm</button>
    </div>
  </div>
</hlm-drawer>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-drawer` | direction, id, state, role, hasBackdrop, positionStrategy, scrollStrategy, restoreFocus, closeOnOutsidePointerEvents, attachTo, attachPositions, autoFocus, disableClose, aria-describedby, aria-labelledby, aria-label, aria-modal | - |
| `button[hlmDrawerTrigger]` | direction, id, type, brnDialogTriggerFor | - |
| `[hlmDrawerPortal]` | class, context | - |
| `[hlmDrawerContent]` | no inputs | - |
| `[hlmDrawerHandle]` | closeThreshold | - |
| `[hlmDrawerHeader]` | no inputs | - |
| `[hlmDrawerTitle]` | no inputs | - |
| `[hlmDrawerDescription]` | no inputs | - |
| `[hlmDrawerFooter]` | no inputs | - |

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
