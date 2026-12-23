A button that opens a calendar.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<hlm-date-picker buttonId="due" [(date)]="due" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-date-picker` | date, buttonId, placeholder, disabled | - |

## Do

- Show the date in an unambiguous format.

## Don't

- Don't force the calendar when typing is faster.

## Accessibility

Escape closes and returns focus.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default |
| Space and size | control-height-md, space-10, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, ring-width-md, shadow-control |
