A button that stays on or off.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<button hlmToggle aria-label="Bold"><ng-icon name="phosphorTextB" /></button>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `button[hlmToggle]` | state, disabled, aria-label | - |

## Do

- Name icon-only toggles.

## Don't

- Don't change the label when the state changes.

## Accessibility

Reports aria-pressed.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-background-pressed, color-border-focus, color-ring-focus, color-text-default |
| Space and size | control-height-md, icon-size-md, space-10, space-2, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, opacity-48, radius-lg, ring-width-md |
