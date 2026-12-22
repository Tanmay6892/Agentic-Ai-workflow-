A chat viewport that follows new messages without stealing the reader's place.

## Usage

```ts
import { HlmConversationImports } from '@zadex/helm/conversation';
```

```html
<div brnMessageScrollerProvider [autoScroll]="true">
  <div brnMessageScroller class="zdx-scroller">
    <div brnMessageScrollerViewport class="zdx-scroller-viewport">
      <div brnMessageScrollerContent class="zdx-scroller-content">...</div>
    </div>
    <button brnMessageScrollerButton direction="end">Latest</button>
  </div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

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
| Shape, type and depth | border-width-sm, radius-full, radius-lg, ring-width-md, shadow-control |
