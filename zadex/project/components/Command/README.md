A searchable list of actions.

## Usage

```ts
import { HlmCommandImports } from '@zadex/helm/command';
```

```html
<div hlmCommand>
  <div hlmCommandSearch><input hlmCommandInput aria-label="Search commands" /></div>
  <div hlmCommandList aria-label="Commands"><button hlmCommandItem value="New file">New file</button></div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmCommand]` | id, filter, disabled, search | - |
| `[hlmCommandSearch]` | no inputs | - |
| `input[hlmCommandInput]` | id | - |
| `[hlmCommandList]` | id, aria-label | - |
| `button[hlmCommandItem]` | id, value, disabled | - |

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
