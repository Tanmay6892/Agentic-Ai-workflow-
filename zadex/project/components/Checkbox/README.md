Turns an independent option on or off, or selects several items.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<hlm-checkbox inputId="updates" [(checked)]="updates" />
<label for="updates">Email me product updates</label>
```

## API

| Input | Values | Default |
|---|---|---|
| checked | boolean (two-way) | false |
| indeterminate | boolean | false |
| disabled | boolean | false |
| invalid | boolean | false |

## Do

- Phrase the label so that checked means yes.
- Use indeterminate for a partly selected group.

## Don't

- Don't use it for a setting that applies at once; use a switch.

## Accessibility

A button with role checkbox. Space toggles it. The label must point to inputId.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-default, color-border-danger-strong, color-border-focus, color-border-strong, color-ring-danger, color-ring-focus, color-text-on-strong |
| Space and size | icon-size-sm, space-16 |
| Shape, type and depth | border-width-sm, opacity-48, radius-md, ring-width-md, shadow-control |
