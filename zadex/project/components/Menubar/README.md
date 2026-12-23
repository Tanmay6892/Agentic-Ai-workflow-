A row of menus, as in desktop editors.

## Usage

```ts
import { HlmMenusImports } from '@zadex/helm/menus';
```

```html
<div hlmMenubar>
  <button hlmMenubarTrigger [cdkMenuTriggerFor]="menu">File</button>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmMenubar]` | no inputs | - |
| `button[hlmMenubarTrigger]` | no inputs | - |

## Do

- Use it for dense productivity tools.

## Don't

- Don't use it for site navigation.

## Accessibility

Menubar role; left and right arrows move between menus.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-hover, color-border-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-sm, space-10, space-2, space-4, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, radius-md, ring-width-md, shadow-control, size-140, size-220 |
