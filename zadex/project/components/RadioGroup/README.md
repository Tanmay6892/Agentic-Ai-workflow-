Picks exactly one of a few options that are all visible.

## Usage

```ts
import { HlmFormImports } from '@zadex/helm/forms';
```

```html
<div hlmRadioGroup aria-label="Plan" [value]="plan()" (valueChange)="plan.set($event)">
  <hlm-radio value="free">Free</hlm-radio>
  <hlm-radio value="pro">Pro</hlm-radio>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| value | string | - |
| valueChange | output | - |
| disabled | boolean, group or item | false |

## Do

- Preselect the safest or most common option.
- Name the group with aria-label or a legend.

## Don't

- Don't use it for more than about 6 options; use a select.

## Accessibility

Native radios underneath, so Tab enters the group and arrow keys move the choice.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-default, color-border-strong, color-ring-focus, color-text-default |
| Space and size | space-12, space-16, space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, opacity-48, radius-full, ring-width-md, shadow-control |
