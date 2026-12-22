A text field that suggests matches while keeping free text.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<div brnAutocomplete brnPopover [search]="q()" (searchChange)="q.set($event)">
  <div brnAutocompleteAnchor class="zdx-input-group"><input brnAutocompleteInput class="zdx-input-group-input" /></div>
  <div *brnPopoverContent brnAutocompleteContent class="zdx-listbox">
    <div brnAutocompleteList><div hlmAutocompleteItem value="Figma">Figma</div></div>
  </div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Use it when any typed value is valid.

## Don't

- Don't use it when the value must come from the list; use a combobox.

## Accessibility

Arrow keys move through suggestions, Enter accepts, Escape closes.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-background-raised, color-border-overlay, color-text-default |
| Space and size | space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, shadow-overlay |
