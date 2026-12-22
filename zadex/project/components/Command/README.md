A searchable list of actions.

## Usage

```ts
import { HlmMenusImports } from '@zadex/helm/menus';
```

```html
<div hlmCommand class="zdx-command">
  <input brnCommandInput aria-label="Search commands" />
  <div brnCommandList><button hlmCommandItem value="New file">New file</button></div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Show keyboard shortcuts.

## Don't

- Don't make it the only way to reach an action.

## Accessibility

Type to filter, arrows to move, Enter to run.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-background-raised, color-border-default, color-border-overlay, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-lg, space-12, space-4, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-size-sm, line-height-md, radius-lg, ring-width-md, shadow-overlay |
