Panels the user can resize.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<div brnResizableGroup class="zdx-resizable">
  <div brnResizablePanel [defaultSize]="35">...</div>
  <div brnResizeHandle class="zdx-resize-handle"></div>
  <div brnResizablePanel [defaultSize]="65">...</div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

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
| Shape, type and depth | border-width-sm, radius-lg |
