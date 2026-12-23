A single line of text, such as a name, email or search term.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<div hlmField>
  <label hlmFieldLabel for="email">Email</label>
  <input hlmInput id="email" type="email" />
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| type | any native input type | text |
| forceInvalid | boolean | false |
| disabled | boolean | false |

## Do

- Give every input a visible label.
- Set type and autocomplete so the right keyboard and autofill appear.
- Say how to fix an error, next to the field.

## Don't

- Don't use the placeholder as the label.
- Don't size a field far beyond the content it expects.

## Accessibility

Native input. Link help and error text with aria-describedby. Invalid sets aria-invalid with a red edge and ring, so pair it with a written message.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-danger-strong, color-border-focus, color-border-strong, color-ring-danger, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-md, space-10, space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, opacity-48, radius-lg, ring-width-md, shadow-control |
