The visible name of a control.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<label hlmLabel for="name">Display name</label>
<input hlmInput id="name" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `label[hlmLabel]` | id, for | - |
| `input[hlmInput]` | id, forceInvalid | - |

## Do

- Keep it short and specific.

## Don't

- Don't replace it with a placeholder.

## Accessibility

Clicking the label focuses its control.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-text-danger, color-text-default, color-text-subtle |
| Space and size | space-6, space-8 |
| Shape, type and depth | font-sans, font-size-md, font-weight-medium, line-height-md |
