A persistent message inside the page about its state.

## Usage

```ts
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<div hlmAlert variant="warning">
  <ng-icon name="phosphorWarning" />
  <div hlmAlertTitle>Storage almost full</div>
  <div hlmAlertDescription>Free up space to keep uploading.</div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| variant | default, info, success, warning, danger | default |

## Do

- Keep the icon; colour alone must not carry the meaning.
- Say what to do next.

## Don't

- Don't stack several alerts; combine them.
- Don't use it for passing confirmations; use a toast.

## Accessibility

warning and danger use role alert; the others use role status.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-subtle, color-background-danger-subtle, color-background-raised, color-background-success-subtle, color-background-warning-subtle, color-border-action-subtle, color-border-danger-subtle, color-border-default, color-border-success-subtle, color-border-warning-subtle, color-text-action, color-text-danger, color-text-default, color-text-subtle, color-text-success, color-text-warning |
| Space and size | icon-size-md, space-10, space-12, space-16, space-2 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-weight-medium, line-height-md, radius-lg |
