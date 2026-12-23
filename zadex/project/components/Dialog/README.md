A modal window for a focused task or a decision that must be made now.

## Usage

```ts
import { HlmDialogImports } from '@zadex/helm/dialog';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<hlm-dialog>
  <button hlmBtn variant="outline" hlmDialogTrigger>Edit project</button>
  <div *hlmDialogPortal="let ctx" hlmDialogContent>
    <div hlmDialogHeader>
      <h2 hlmDialogTitle>Title</h2>
      <p hlmDialogDescription>What happens next.</p>
    </div>
    <div hlmDialogFooter>
      <button hlmBtn variant="outline" (click)="ctx.close()">Cancel</button>
      <button hlmBtn (click)="ctx.close()">Confirm</button>
    </div>
  </div>
</hlm-dialog>
```

## API

| Input | Values | Default |
|---|---|---|
| state | open, closed | closed |
| disableClose | boolean | false |
| closed | output | - |

## Do

- Title it with the question or task.
- Name the action on the button: "Delete project".

## Don't

- Don't open a dialog on top of a dialog.
- Don't use it for information that can sit in the page.

## Accessibility

Focus is trapped, Escape closes, and focus returns to the trigger.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-background-scrim, color-border-overlay, color-text-default, color-text-subtle |
| Space and size | space-12, space-16, space-24, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-lg, font-size-md, font-weight-medium, line-height-lg, line-height-md, radius-xl, shadow-overlay |
