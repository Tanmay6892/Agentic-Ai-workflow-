A short, passing confirmation that does not block work.

## Usage

```ts
import { HlmToastImports } from '@zadex/helm/toast';
import { HlmButtonImports } from '@zadex/helm/button';
import { toast } from '@zadex/helm/toast';
```

```html
<!-- once, near the app root -->
<hlm-toaster />

<!-- in the component: import { toast } from '@zadex/helm/toast' -->
<button hlmBtn (click)="save()">Save</button>
```

## API

| Input | Values | Default |
|---|---|---|
| toast(title, options) | description, action, duration | - |
| toast.success / error | typed shortcuts | - |

## Do

- Keep it to one line where possible.
- Offer Undo for reversible actions.

## Don't

- Don't put anything essential only in a toast.
- Don't use it for form errors.

## Accessibility

Announced through a live region. Toasts pause on hover.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-border-default, color-text-default, color-text-subtle |
| Shape, type and depth | font-sans, font-size-md, radius-lg, shadow-overlay |
