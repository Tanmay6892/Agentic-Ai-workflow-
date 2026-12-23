A text field that suggests matches while keeping free text.

## Usage

```ts
import { HlmAutocompleteImports } from '@zadex/helm/autocomplete';
import { HlmPopoverImports } from '@zadex/helm/popover';
```

```html
<div hlmAutocomplete [search]="q()" (searchChange)="q.set($event)">
  <div hlmAutocompleteAnchor><input hlmAutocompleteInput aria-label="Design tool" /></div>
  <div *hlmPopoverPortal hlmAutocompleteContent>
    <div hlmAutocompleteList><div hlmAutocompleteItem value="Figma">Figma</div></div>
  </div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmAutocomplete]` | disabled, isItemEqualToValue, itemToString, autoHighlight, value, search, align, sideOffset, offsetX, id, state, role, aria-modal, hasBackdrop, positionStrategy, scrollStrategy, closeOnOutsidePointerEvents, attachTo, attachPositions, disableClose, autoFocus, restoreFocus | - |
| `[hlmAutocompleteAnchor]` | no inputs | - |
| `input[hlmAutocompleteInput]` | id, autocomplete, aria-invalid, forceInvalid | - |
| `[hlmPopoverPortal]` | class, context | - |
| `[hlmAutocompleteContent]` | no inputs | - |
| `[hlmAutocompleteList]` | id, aria-label, aria-labelledby | - |
| `[hlmAutocompleteItem]` | id, value, disabled | - |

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
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, shadow-overlay, size-240 |
