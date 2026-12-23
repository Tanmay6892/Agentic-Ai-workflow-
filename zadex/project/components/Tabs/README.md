Switches between related views in the same place.

## Usage

```ts
import { HlmNavigationImports } from '@zadex/helm/navigation';
```

```html
<div hlmTabs="overview">
  <div hlmTabsList aria-label="Project sections">
    <button hlmTabsTrigger="overview">Overview</button>
  </div>
  <div hlmTabsContent="overview">...</div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| hlmTabs | active tab key | - |
| variant | default, line (on the list) | default |
| activationMode | automatic, manual | automatic |

## Do

- Use short, parallel labels.

## Don't

- Don't use tabs for steps that happen in order.
- Don't wrap tabs onto two rows.

## Accessibility

Arrow keys move between tabs, Home and End jump, and each panel is linked to its tab.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-neutral-subtle, color-border-default, color-border-focus, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-sm, space-12, space-2, space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, opacity-48, radius-lg, radius-md, ring-width-md, ring-width-sm, shadow-control |
