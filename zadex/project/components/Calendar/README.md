A month grid for picking a date.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<hlm-calendar [(date)]="date" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-calendar` | disabled, date, min, max | - |

## Do

- Set min and max to block invalid dates.

## Don't

- Don't use it for birth dates; let people type.

## Accessibility

Grid with arrow key movement. Uses the native date adapter.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-hover, color-background-pressed, color-border-focus, color-ring-focus, color-text-default, color-text-on-strong, color-text-subtle |
| Space and size | control-height-sm, control-height-xs, space-12, space-2 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-size-sm, font-weight-medium, font-weight-regular, line-height-md, opacity-48, radius-md, ring-width-md |
