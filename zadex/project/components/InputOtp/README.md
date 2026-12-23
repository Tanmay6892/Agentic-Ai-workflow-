Fixed-length code entry, one box per character.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<hlm-input-otp [length]="6" [(value)]="code" label="One-time code" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-input-otp` | length, value, inputId, label | - |

## Do

- Allow paste.
- Say where the code was sent.

## Don't

- Don't use it for values people need to read back.

## Accessibility

One real input underneath, so paste and autofill work.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-md, space-16, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, ring-width-md, shadow-control |
