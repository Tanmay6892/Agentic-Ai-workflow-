Shows how far a known or unknown task has got.

## Usage

```ts
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<hlm-progress [value]="60" label="Upload progress" />
<hlm-progress [value]="null" label="Loading" />
```

## API

| Input | Values | Default |
|---|---|---|
| value | 0 to 100, or null for unknown | 0 |
| label | accessible name | Progress |

## Do

- Show a percentage or step text for long tasks.

## Don't

- Don't use it for waits under a second.

## Accessibility

Role progressbar with a value. Reduced motion stops the animation.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-pressed |
| Space and size | space-6 |
| Shape, type and depth | duration-slide, duration-slow, radius-full |
