An input joined with icons, text or a button.

## Usage

```ts
import { HlmInputsImports } from '@zadex/helm/inputs';
```

```html
<div hlmInputGroup>
  <span hlmInputGroupAddon>https://</span>
  <input hlmInputGroupInput aria-label="Website" />
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmInputGroup]` | no inputs | - |
| `[hlmInputGroupAddon]` | no inputs | - |
| `input[hlmInputGroupInput]` | no inputs | - |

## Do

- Keep addons short.

## Don't

- Don't rely on an addon as the only label.

## Accessibility

The group shows one focus ring. Each input still needs a name.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-md, control-height-sm, icon-size-md, space-10, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-lg, ring-width-md, shadow-control |
