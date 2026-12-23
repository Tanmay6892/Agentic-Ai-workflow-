A chat viewport that follows new messages without stealing the reader's place.

## Usage

```ts
import { HlmMessageScrollerImports } from '@zadex/helm/message-scroller';
```

```html
<div hlmMessageScrollerProvider [autoScroll]="true">
  <div hlmMessageScroller>
    <div hlmMessageScrollerViewport aria-label="Conversation">
      <div hlmMessageScrollerContent>...</div>
    </div>
    <button hlmMessageScrollerButton direction="end" aria-label="Jump to latest">Latest</button>
  </div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmMessageScrollerProvider]` | autoScroll, defaultScrollPosition, scrollEdgeThreshold, scrollPreviousItemPeek, scrollMargin | - |
| `[hlmMessageScroller]` | no inputs | - |
| `[hlmMessageScrollerViewport]` | preserveScrollOnPrepend, aria-label, tabindex | - |
| `[hlmMessageScrollerContent]` | aria-relevant, spacerClassName | - |
| `button[hlmMessageScrollerButton]` | direction, behavior, aria-label | - |

## Do

- Offer a jump-to-latest control.

## Don't

- Don't force scroll while someone reads history.

## Accessibility

The content is a live log.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-border-default, color-border-focus, color-ring-focus, color-text-default |
| Space and size | control-height-sm, space-12 |
| Shape, type and depth | border-width-sm, radius-full, radius-lg, ring-width-md, shadow-control, size-280 |
