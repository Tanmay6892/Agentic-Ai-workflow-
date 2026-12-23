A searchable list where the value must be one of the options.

## Usage

```ts
import { HlmComboboxImports } from '@zadex/helm/combobox';
import { HlmPopoverImports } from '@zadex/helm/popover';
```

```html
<div hlmCombobox [value]="value()" (valueChange)="value.set($event)">
  <div hlmComboboxAnchor><input hlmComboboxInput aria-label="Design tool" /></div>
  <div *hlmPopoverPortal hlmComboboxContent>
    <p hlmComboboxEmpty>No tool found.</p>
    <div hlmComboboxList><div hlmComboboxItem value="Figma">Figma</div></div>
  </div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmCombobox]` | disabled, filterOptions, isItemEqualToValue, itemToString, filter, autoHighlight, closeOnSelect, value, isSingleValuePresent, search, align, sideOffset, offsetX, id, state, role, aria-modal, hasBackdrop, positionStrategy, scrollStrategy, closeOnOutsidePointerEvents, attachTo, attachPositions, disableClose, autoFocus, restoreFocus | - |
| `[hlmComboboxAnchor]` | no inputs | - |
| `input[hlmComboboxInput]` | id, aria-invalid, forceInvalid, closeOnTriggerClick | - |
| `[hlmPopoverPortal]` | class, context | - |
| `[hlmComboboxContent]` | id | - |
| `[hlmComboboxEmpty]` | no inputs | - |
| `[hlmComboboxList]` | id, aria-label | - |
| `[hlmComboboxItem]` | id, value, disabled | - |

## Do

- Use it for long lists.
- Show an empty message when nothing matches.

## Don't

- Don't use it for fewer than about 8 options.

## Accessibility

Combobox and listbox roles; arrow keys and Enter select.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-background-raised, color-border-overlay, color-text-default |
| Space and size | space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, shadow-overlay, size-240 |
