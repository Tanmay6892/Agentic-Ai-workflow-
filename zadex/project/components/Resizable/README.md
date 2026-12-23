Panels the user can resize.

## Usage

```ts
import { HlmResizableImports } from '@zadex/helm/resizable';
```

```html
<div hlmResizableGroup>
  <div hlmResizablePanel [defaultSize]="35">...</div>
  <div hlmResizableHandle aria-label="Resize panels"></div>
  <div hlmResizablePanel [defaultSize]="65">...</div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmResizableGroup]` | id, direction, layout | - |
| `[hlmResizablePanel]` | id, defaultSize, minSize, maxSize, collapsible | - |
| `[hlmResizableHandle]` | withHandle, disabled | - |

## Do

- Set a minimum size.

## Don't

- Don't use it on narrow screens.

## Accessibility

The handle is a focusable separator moved with arrow keys.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-border-focus |
| Space and size | space-6 |
| Shape, type and depth | border-width-sm, radius-lg, size-180 |
