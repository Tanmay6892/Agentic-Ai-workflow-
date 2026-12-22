Shows or hides one extra block.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<div brnCollapsible>
  <button brnCollapsibleTrigger>Toggle</button>
  <div brnCollapsibleContent class="zdx-collapsible-body">...</div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Keep the summary useful when closed.

## Don't

- Don't stack many; use an accordion.

## Accessibility

The trigger reports aria-expanded.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-text-default |
| Space and size | space-12, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-md |
