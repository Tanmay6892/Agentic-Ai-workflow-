Shows where a page sits and links back up.

## Usage

```ts
import { HlmNavigationImports } from '@zadex/helm/navigation';
```

```html
<nav aria-label="Breadcrumb">
  <ol hlmBreadcrumbList>
    <li hlmBreadcrumbItem><a href="/projects">Projects</a></li>
    <li hlmBreadcrumbItem><span aria-current="page">Atlas</span></li>
  </ol>
</nav>
```

## API

| Input | Values | Default |
|---|---|---|
| aria-current="page" | on the last item | - |

## Do

- End with the current page, not linked.

## Don't

- Don't use it as the only navigation.
- Don't show it for a flat site.

## Accessibility

A labelled nav with an ordered list. Separators are decorative.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-ring-focus, color-text-default, color-text-subtle |
| Space and size | space-8 |
| Shape, type and depth | font-sans, font-size-md, line-height-md, radius-md, ring-width-md |
