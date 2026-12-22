Events in order, with where things stand now.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<ol hlmTimeline>
  <li hlmTimelineItem status="success"><time>09:10</time><strong>Brief approved</strong></li>
</ol>
```

## API

| Input | Values | Default |
|---|---|---|
| status | default, current, success, danger | default |

## Do

- Keep one order, and say the time of each event.

## Don't

- Don't rely on the dot colour alone; word the outcome.

## Accessibility

An ordered list. Mark the current step with aria-current step.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-danger-strong, color-background-default, color-background-success-strong, color-border-default, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | space-10, space-12, space-20, space-24, space-32, space-4 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-size-sm, font-weight-medium, line-height-md, radius-full, ring-width-md, ring-width-sm |
