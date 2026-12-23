Turns a setting on or off with immediate effect.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<hlm-switch inputId="alerts" [(checked)]="alerts" />
<label for="alerts">Desktop notifications</label>
```

## API

| Input | Values | Default |
|---|---|---|
| checked | boolean (two-way) | false |
| disabled | boolean | false |

## Do

- Label the setting, not the state.
- Apply the change straight away.

## Don't

- Don't use it in a form that needs a Save button; use a checkbox.

## Accessibility

A button with role switch. Space or Enter toggles it, and position shows the state as well as colour.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-default, color-border-focus, color-border-strong, color-ring-focus |
| Space and size | space-16, space-2, space-32 |
| Shape, type and depth | border-width-sm, duration-base, opacity-48, radius-full, ring-width-md, shadow-control |
