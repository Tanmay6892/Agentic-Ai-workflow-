Compares records across the same set of attributes.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<div hlmTableContainer aria-label="Projects table">
  <table hlmTable>
    <thead><tr><th scope="col">Project</th><th scope="col" class="num">Files</th></tr></thead>
    <tbody><tr><td>Atlas</td><td class="num">12</td></tr></tbody>
  </table>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| class="num" | right-aligned figures | - |
| aria-selected | on a row | - |

## Do

- Right-align numbers.
- Add an empty state for zero rows.

## Don't

- Don't use a table for layout.

## Accessibility

Real table markup with scoped headers. The scroll container is focusable.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-border-default, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-lg, space-16, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, ring-width-md |
