Moves through a long list one page at a time.

## Usage

```ts
import { HlmNavigationImports } from '@zadex/helm/navigation';
```

```html
<hlm-pagination [(page)]="page" [total]="12" />
```

## API

| Input | Values | Default |
|---|---|---|
| page | number (two-way) | 1 |
| total | number of pages | 10 |

## Do

- Keep the page in the URL so it can be shared.

## Don't

- Don't paginate short lists.

## Accessibility

A labelled nav; the current page has aria-current and ends are disabled.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-hover, color-border-default, color-border-focus, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-md, control-height-sm, space-10, space-4, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, opacity-48, radius-lg, ring-width-md, shadow-control |
