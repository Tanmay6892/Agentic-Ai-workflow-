Related toggles for one or several choices.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<div hlmToggleGroup type="single" [nullable]="false" [value]="view()" (valueChange)="view.set($event)">
  <button hlmToggleGroupItem value="list">List</button>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmToggleGroup]` | type, value, nullable, disabled | - |
| `button[hlmToggleGroupItem]` | value, disabled, aria-label | - |

## Do

- Use single for view switching.

## Don't

- Don't exceed about 5 items.

## Accessibility

Each item reports its pressed state.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-background-pressed, color-border-focus, color-ring-focus, color-text-default |
| Space and size | control-height-md, icon-size-md, space-10, space-2, space-6 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, opacity-48, radius-lg, ring-width-md |
