Shows or hides one extra block.

## Usage

```ts
import { HlmCollapsibleImports } from '@zadex/helm/collapsible';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<div hlmCollapsible>
  <button hlmBtn variant="ghost" hlmCollapsibleTrigger>Toggle files</button>
  <div hlmCollapsibleContent>...</div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmCollapsible]` | expanded, disabled | - |
| `button[hlmCollapsibleTrigger]` | type | - |
| `[hlmCollapsibleContent]` | id | - |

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
