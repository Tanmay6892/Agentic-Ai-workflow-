A menu opened by right-click on an area.

## Usage

```ts
import { HlmDropdownMenuImports } from '@zadex/helm/dropdown-menu';
import { HlmMenusImports } from '@zadex/helm/menus';
```

```html
<div hlmContextArea [cdkContextMenuTriggerFor]="menu">...</div>
<ng-template #menu><hlm-dropdown-menu>...</hlm-dropdown-menu></ng-template>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-dropdown-menu, hlm-dropdown-menu-sub` | no inputs | - |
| `[hlmContextArea]` | no inputs | - |

## Do

- Mirror these actions somewhere visible.

## Don't

- Don't hide primary actions in it.

## Accessibility

Opens with the menu key or Shift F10 when focused.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-hover, color-border-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-sm, space-10, space-2, space-4, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, radius-md, ring-width-md, shadow-control, size-140, size-220 |
