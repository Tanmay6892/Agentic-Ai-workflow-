A modal window for a focused task or a decision that must be made now.

## Usage

```ts
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<brn-dialog>
  <brn-dialog-overlay class="zdx-overlay" />
  <button hlmBtn brnDialogTrigger>Delete project</button>
  <div *brnDialogContent="let ctx" class="zdx-dialog">
    <h2 brnDialogTitle>Delete Atlas?</h2>
    <p brnDialogDescription>You cannot undo this.</p>
    <div hlmDialogFooter><button hlmBtn variant="outline" brnDialogClose>Cancel</button></div>
  </div>
</brn-dialog>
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
