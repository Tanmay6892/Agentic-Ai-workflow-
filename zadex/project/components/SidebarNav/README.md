The primary vertical list of destinations.

## Usage

```ts
import { HlmNavigationImports } from '@zadex/helm/navigation';
```

```html
<nav hlmSidebar aria-label="Main">
  <span hlmSidebarGroupLabel>Workspace</span>
  <a hlmSidebarItem href="/home" [active]="true"><ng-icon name="phosphorHouse" /><span>Home</span></a>
</nav>
```

## API

| Input | Values | Default |
|---|---|---|
| collapsed | boolean, icons only | false |
| active | boolean, on an item | false |

## Do

- Keep to about 7 items per group.
- Keep aria-label on items so the collapsed rail stays named.

## Don't

- Don't mix actions with destinations.

## Accessibility

Links in a labelled nav; the current one has aria-current page.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-pressed, color-background-subtle, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-sm, icon-size-md, space-16, space-2, space-8 |
| Shape, type and depth | font-sans, font-size-md, font-size-sm, font-weight-medium, line-height-md, radius-md, ring-width-md, size-240 |
