A searchable list where the value must be one of the options.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<div brnCombobox brnPopover [value]="value()" (valueChange)="value.set($event)">
  <div brnComboboxAnchor class="zdx-input-group"><input brnComboboxInput brnComboboxPopoverTrigger class="zdx-input-group-input" /></div>
  <div *brnPopoverContent brnComboboxContent class="zdx-listbox">
    <div brnComboboxList><div hlmComboboxItem value="Figma">Figma</div></div>
  </div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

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
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, shadow-overlay |
