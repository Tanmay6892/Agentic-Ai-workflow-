The browser select, styled.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<select hlmNativeSelect id="tz"><option>India (IST)</option></select>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `select[hlmNativeSelect]` | no inputs | - |

## Do

- Prefer it on mobile and in long plain lists.

## Don't

- Don't use it when options need icons or descriptions.

## Accessibility

Fully native. Connect a label.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default |
| Space and size | control-height-md, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, opacity-48, radius-lg, ring-width-md, shadow-control |
