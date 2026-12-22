Top site navigation with panels.

## Usage

```ts
import { HlmMenusImports } from '@zadex/helm/menus';
```

```html
<nav brnNavigationMenu>
  <ul brnNavigationMenuList>
    <li brnNavigationMenuItem id="product">
      <button brnNavigationMenuTrigger>Product</button>
      <div *brnNavigationMenuContent>...</div>
    </li>
  </ul>
</nav>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Group links by user goal.

## Don't

- Don't nest a second level of panels.

## Accessibility

Buttons open panels; links stay links.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-hover, color-border-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-sm, space-10, space-2, space-4, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, radius-md, ring-width-md, shadow-control |
