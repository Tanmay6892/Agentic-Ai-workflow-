A short, passing confirmation that does not block work.

## Usage

```ts
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<brn-sonner-toaster />

// in code
import { toast } from '@spartan-ng/brain/sonner';
toast.success('Project saved');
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
