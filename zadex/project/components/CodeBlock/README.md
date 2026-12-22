Shows code with a copy button.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<hlm-code-block title="button.html" [code]="snippet" />
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Label the file or language.

## Don't

- Don't use it for single words.

## Accessibility

Scrollable and focusable; copying is announced. No syntax highlighting.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-subtle, color-border-default, color-text-default, color-text-subtle |
| Space and size | space-12, space-4, space-6 |
| Shape, type and depth | border-width-sm, font-mono, font-sans, font-size-md, font-size-sm, line-height-md, radius-lg |
