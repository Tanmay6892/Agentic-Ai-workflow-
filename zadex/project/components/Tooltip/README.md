A brief label that appears on hover or focus.

## Usage

```ts
import { HlmButtonImports } from '@zadex/helm/button';
import { HlmFeedbackImports } from '@zadex/helm/feedback';
```

```html
<button hlmBtn variant="ghost" size="icon" aria-label="Copy link" hlmTooltip="Copy link">
  <ng-icon name="phosphorCopy" />
</button>
```

## API

| Input | Values | Default |
|---|---|---|
| hlmTooltip | text | - |
| position | top, right, bottom, left | top |
| showDelay / hideDelay | milliseconds | library default |

## Do

- Use it to name icon-only buttons.
- Keep it under one short sentence.

## Don't

- Don't put links or buttons inside.
- Don't hide essential help in it; touch users may never see it.

## Accessibility

Shows on keyboard focus as well as hover. Keep the aria-label on the button.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-inverse, color-text-inverse |
| Space and size | space-10, space-6 |
| Shape, type and depth | font-sans, font-size-sm, line-height-sm, radius-md, size-240 |
