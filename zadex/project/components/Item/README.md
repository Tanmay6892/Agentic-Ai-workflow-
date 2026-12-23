A row with media, text and an action.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<div hlmItem>
  <div hlmItemMedia>...</div>
  <div hlmItemContent><div hlmItemTitle>Title</div></div>
  <div hlmItemActions>...</div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmItem]` | no inputs | - |
| `[hlmItemMedia]` | no inputs | - |
| `[hlmItemContent]` | no inputs | - |
| `[hlmItemTitle]` | no inputs | - |
| `[hlmItemActions]` | no inputs | - |

## Do

- Keep one action per row.

## Don't

- Don't nest interactive rows.

## Accessibility

Layout only; use list markup for collections.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-neutral-subtle, color-border-default, color-text-default, color-text-subtle |
| Space and size | control-height-md, icon-size-md, space-12 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg, radius-md |
