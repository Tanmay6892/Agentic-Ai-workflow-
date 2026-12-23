Picks a number or range by dragging.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<hlm-slider [(value)]="volume" [min]="0" [max]="100" label="Volume" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-slider` | value, min, max, step, disabled, label | - |

## Do

- Show the current value.

## Don't

- Don't use it when an exact number matters; use an input.

## Accessibility

Slider role; arrow keys step, Home and End jump.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-default, color-background-pressed, color-ring-focus |
| Space and size | space-16, space-20, space-6 |
| Shape, type and depth | border-width-sm, opacity-48, radius-full, ring-width-md, shadow-control |
