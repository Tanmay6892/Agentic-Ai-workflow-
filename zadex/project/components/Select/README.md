Picks one value from a list that stays closed until needed.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<div hlmSelect [value]="role()" (valueChange)="role.set($event)">
  <hlm-select-trigger buttonId="role"><span brnSelectValue placeholder="Choose a role"></span></hlm-select-trigger>
  <div *brnPopoverContent class="zdx-select-content" brnSelectContent>
    <div brnSelectList><hlm-select-item value="Designer">Designer</hlm-select-item></div>
  </div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| value | the selected value | null |
| valueChange | output | - |
| disabled | boolean | false |
| invalid | boolean, on the trigger | false |

## Do

- Use it for 5 or more options.
- Write a placeholder that says what to choose.

## Don't

- Don't use it for two or three options; use a radio group.
- Don't put actions in it; use a dropdown menu.

## Accessibility

Arrow keys move, Enter selects, Escape closes and returns focus. Connect a label to buttonId.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-hover, color-background-raised, color-border-danger-strong, color-border-focus, color-border-overlay, color-border-strong, color-ring-danger, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-md, icon-size-md, space-10, space-4, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, radius-md, ring-width-md, shadow-control, shadow-overlay |
