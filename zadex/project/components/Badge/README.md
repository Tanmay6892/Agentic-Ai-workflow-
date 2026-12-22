A short status or category label.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<span hlmBadge variant="success">Active</span>
```

## API

| Input | Values | Default |
|---|---|---|
| variant | default, secondary, outline, success, warning, destructive | default |

## Do

- Use one or two words.
- Keep the same colour for the same status everywhere.

## Don't

- Don't make it look clickable.

## Accessibility

Text carries the meaning; colour only supports it.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-danger-subtle, color-background-neutral-subtle, color-background-success-subtle, color-background-warning-subtle, color-border-default, color-text-danger, color-text-default, color-text-on-strong, color-text-success-strong, color-text-warning-strong |
| Space and size | icon-size-sm, space-20, space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-sm, font-weight-medium, line-height-sm, radius-full |
