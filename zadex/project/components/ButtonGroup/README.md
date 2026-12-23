Joins closely related actions.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<div hlmButtonGroup aria-label="Zoom">
  <button hlmBtn variant="outline">Zoom out</button>
  <button hlmBtn variant="outline">Zoom in</button>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmButtonGroup]` | no inputs | - |
| `button[hlmBtn], a[hlmBtn]` | variant, size, disabled | - |

## Do

- Use one variant across the group.

## Don't

- Don't put a destructive action beside safe ones.

## Accessibility

Role group with a name.

## Tokens

| Part | Tokens |
|---|---|
| Shape, type and depth | border-width-sm |
