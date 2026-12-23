A placeholder in the shape of content that is still loading.

## Usage

```ts
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<div role="status" aria-label="Loading content">
  <div hlmSkeleton style="height: 120px"></div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| size | set with width and height | - |

## Do

- Match the layout of the real content.

## Don't

- Don't show it together with a spinner.

## Accessibility

Blocks are hidden from screen readers; label the wrapper. Reduced motion stops the pulse.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-pressed |
| Shape, type and depth | duration-pulse, easing-pulse, opacity-48, radius-md |
