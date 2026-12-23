The title, context and main actions of a page.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<header hlmPageHeader>
  <div><h1 hlmPageTitle>Atlas redesign</h1><p hlmPageDescription>Updated 2 hours ago.</p></div>
  <div hlmPageActions><button hlmBtn>New file</button></div>
</header>
```

## API

| Input | Values | Default |
|---|---|---|
| parts | hlmPageHeader, Title, Description, Actions | - |

## Do

- Use one h1 per page.
- Keep to one primary action.

## Don't

- Don't crowd it with filters; use a filter bar.

## Accessibility

A header with a real heading.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-text-default, color-text-subtle |
| Space and size | space-16, space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-size-xl, font-weight-semibold, line-height-md, line-height-xl |
