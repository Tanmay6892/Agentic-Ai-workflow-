Label and value pairs for one record.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<dl hlmDescriptionList>
  <div hlmDescriptionItem><dt>Owner</dt><dd>Asha Rao</dd></div>
</dl>
```

## API

| Input | Values | Default |
|---|---|---|
| layout | horizontal, stacked | horizontal |

## Do

- Keep labels short and consistent.

## Don't

- Don't use it to compare records; use a table.

## Accessibility

Native dl, dt and dd, so pairs are announced together.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-text-default, color-text-subtle |
| Space and size | space-12, space-16, space-4 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md |
