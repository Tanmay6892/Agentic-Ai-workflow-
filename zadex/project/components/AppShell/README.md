The frame of a product: header, sidebar and main area.

## Usage

```ts
import { HlmNavigationImports } from '@zadex/helm/navigation';
```

```html
<div hlmAppShell>
  <header hlmAppShellHeader>...</header>
  <div hlmAppShellBody>
    <nav hlmSidebar aria-label="Main">...</nav>
    <main hlmAppShellMain>...</main>
  </div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| parts | hlmAppShell, Header, Body, Main | - |

## Do

- Keep one main element per page.
- Let people collapse the sidebar.

## Don't

- Don't nest shells.

## Accessibility

Uses header, nav and main landmarks. The toggle reports aria-expanded.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-default, color-text-default |
| Space and size | control-height-md, space-12, space-16, space-20, space-24 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-xl, size-360 |
