Represents a person or team with an image or initials.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<hlm-avatar name="Asha Rao" src="/asha.jpg" />
```

## API

| Input | Values | Default |
|---|---|---|
| name | string, required | - |
| src | image URL | initials |
| size | sm, default, lg | default |

## Do

- Always pass name; it is the accessible label and the fallback.

## Don't

- Don't use it as the only way to identify someone in a list.

## Accessibility

Exposed as one image named after the person.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-neutral-subtle, color-border-overlay, color-text-subtle |
| Space and size | control-height-lg, control-height-sm, control-height-xs, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-sm, font-weight-medium, radius-full, ring-width-sm |
