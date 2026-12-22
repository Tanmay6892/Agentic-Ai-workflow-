Buttons start an action such as saving, creating or deleting. Built the Spartan way: brain for behaviour, a Zadex helm directive for styling in the Vega style.

## Usage

```ts
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<button hlmBtn>Save changes</button>
<button hlmBtn variant="outline">Cancel</button>
<button hlmBtn disabled><span class="zdx-spinner" aria-hidden="true"></span>Saving</button>
<button hlmBtn variant="ghost" size="icon" aria-label="Add"><ng-icon name="phosphorPlus" /></button>
<a hlmBtn variant="link" href="/docs">Read the docs</a>
```

## API

| Input | Values | Default |
|---|---|---|
| variant | default, outline, secondary, ghost, destructive, link | default |
| size | xs, sm, default, lg, icon-xs, icon-sm, icon, icon-lg | default |
| disabled | boolean | false |

## Choosing a variant

| Variant | Use for |
|---|---|
| default | The one main action of a view or dialog |
| outline | Secondary actions beside the main one, such as Cancel |
| secondary | Lower-emphasis actions in toolbars and cards |
| ghost | Dense areas: table rows, headers, icon actions |
| destructive | Deleting or removing something for good |
| link | Actions that read as part of text |

## Do

- Label with a verb and object: "Create project".
- Keep one default button per view.
- Confirm destructive actions, and name what will be lost.
- Give every icon-only button an aria-label.

## Don't

- Don't use a button to navigate; use an anchor with a href.
- Don't use xs or icon-xs as the main touch target on mobile.
- Don't rely on a disabled button to explain what is missing.

## Accessibility

Native button and anchor elements, so Enter works on both and Space on buttons. Focus shows a 3px ring using color-ring-focus. While loading, set disabled and keep a text label.

## Tokens

| Part | Tokens |
|---|---|
| Fill | color-background-action-strong, neutral-subtle, hover, pressed, danger-subtle |
| Text and border | color-text-on-strong, default, action, danger; color-border-default, focus |
| Size | control-height-xs to lg, space-4 to space-10, icon-size-sm and md |
| Shape and type | radius-lg, shadow-control, color-ring-focus, font-size-sm and md, font-weight-medium |
