Top site navigation with panels.

## Usage

```ts
import { HlmNavigationMenuImports } from '@zadex/helm/navigation-menu';
```

```html
<nav hlmNavigationMenu aria-label="Site">
  <ul hlmNavigationMenuList>
    <li hlmNavigationMenuItem id="product">
      <button hlmNavigationMenuTrigger>Product</button>
      <div *hlmNavigationMenuPortal hlmNavigationMenuContent><a hlmNavigationMenuLink href="/overview">Overview</a></div>
    </li>
    <li hlmNavigationMenuItem id="pricing"><a hlmNavigationMenuLink topLevel href="/pricing">Pricing</a></li>
  </ul>
</nav>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `nav[hlmNavigationMenu]` | value, delayDuration, skipDelayDuration, openOn, orientation | - |
| `ul[hlmNavigationMenuList]` | no inputs | - |
| `li[hlmNavigationMenuItem]` | id | - |
| `button[hlmNavigationMenuTrigger]` | align | - |
| `[hlmNavigationMenuPortal]` | no inputs | - |
| `[hlmNavigationMenuContent]` | no inputs | - |
| `a[hlmNavigationMenuLink]` | topLevel, active | - |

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
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, radius-md, ring-width-md, shadow-control, size-140, size-220 |
