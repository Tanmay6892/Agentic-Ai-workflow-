A dropdown menu lists actions or view options that open from a trigger. Behaviour comes from the Angular CDK Menu, as in Spartan, styled in Vega.

## Usage

```ts
import { HlmDropdownMenuImports } from '@zadex/helm/dropdown-menu';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<button hlmBtn variant="outline" [hlmDropdownMenuTrigger]="menu" align="start">Account</button>
<ng-template #menu>
  <hlm-dropdown-menu>
    <hlm-dropdown-menu-label>My account</hlm-dropdown-menu-label>
    <button hlmDropdownMenuItem (triggered)="openProfile()">Profile
      <hlm-dropdown-menu-shortcut>⇧⌘P</hlm-dropdown-menu-shortcut>
    </button>
    <hlm-dropdown-menu-separator />
    <button hlmDropdownMenuItem variant="destructive">Delete</button>
  </hlm-dropdown-menu>
</ng-template>
```

## API

| Part | Inputs |
|---|---|
| hlmDropdownMenuTrigger | side: bottom, top, left, right. align: start, center, end |
| hlmDropdownMenuItem | variant: default, destructive. inset, disabled. Output: triggered |
| hlmDropdownMenuCheckbox, hlmDropdownMenuRadio | cdkMenuItemChecked, keepOpen (default true). Output: cdkMenuItemTriggered |
| hlmDropdownMenuSubTrigger | Template of an hlm-dropdown-menu-sub. side, align |
| label, separator, shortcut, group | Structure and hints |

## Do

- Use for three or more related actions on the same object.
- Order by frequency, group with separators and put destructive items last.
- Keep labels short and start actions with a verb.
- Put radio items in their own group.

## Don't

- Don't use it to pick a form value; use a select.
- Don't nest more than one submenu level.
- Don't hide the main action of a page inside a menu.
- A shortcut hint does not create the shortcut; wire it up yourself.

## Accessibility

Enter, Space or Down Arrow opens the menu. Arrow keys move, Right and Left open and close submenus, Escape closes and returns focus. Icon-only triggers need an aria-label.

## Tokens

| Part | Tokens |
|---|---|
| Surface | color-background-raised, color-border-overlay, shadow-overlay, radius-lg |
| Item | space-6, space-8, radius-md, color-background-hover |
| States | color-text-danger, color-background-danger-subtle, color-background-pressed for keyboard focus |
| Text | font-size-sm and md, color-text-default and subtle |
