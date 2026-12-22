The layout that joins a label, control, help text and error.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<div hlmField [invalid]="hasError">
  <label hlmFieldLabel for="name">Project name</label>
  <input hlmInput id="name" aria-describedby="name-help" />
  <p hlmFieldError id="name-help">Enter a project name.</p>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| orientation | vertical, horizontal | vertical |
| invalid | boolean | false |

## Do

- Replace help text with the error when validation fails.
- Validate on submit or on leaving the field.

## Don't

- Don't show errors before the person has had a chance to type.

## Accessibility

The error uses role alert, so it is announced when it appears.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-text-danger, color-text-default, color-text-subtle |
| Space and size | space-6, space-8 |
| Shape, type and depth | font-sans, font-size-md, font-weight-medium, line-height-md |
