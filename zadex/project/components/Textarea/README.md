Free text that may run over several lines.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<textarea hlmTextarea id="feedback" maxlength="200"></textarea>
```

## API

| Input | Values | Default |
|---|---|---|
| rows | number | 2 |
| forceInvalid | boolean | false |
| disabled | boolean | false |

## Do

- Show a character count when there is a limit.
- Let people resize it vertically.

## Don't

- Don't use it for short values such as a name.

## Accessibility

Native textarea with a label. Put the limit in the description so it is announced.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-danger-strong, color-border-focus, color-border-strong, color-ring-danger, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | space-10, space-32, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, opacity-48, radius-lg, ring-width-md, shadow-control |
