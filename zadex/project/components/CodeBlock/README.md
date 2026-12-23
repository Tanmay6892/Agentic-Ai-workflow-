Shows code with a copy button.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<hlm-code-block title="button.html" [code]="snippet" [lineNumbers]="true" [highlighted]="[2]" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-code-block` | code, title, wrap, lineNumbers, highlighted | - |

## Do

- Label the file or language.

## Don't

- Don't use it for single words.

## Accessibility

Scrollable and focusable; copying is announced. Line numbers, wrap and highlighted, added or removed lines. No syntax highlighting, as in stock Spartan.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-subtle, color-background-danger-subtle, color-background-subtle, color-background-success-subtle, color-border-default, color-border-focus, color-text-default, color-text-subtle |
| Space and size | space-12, space-24, space-4, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-mono, font-sans, font-size-md, font-size-sm, font-weight-medium, line-height-md, radius-lg, ring-width-sm |
