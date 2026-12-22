A system note or divider in a conversation.

## Usage

```ts
import { HlmConversationImports } from '@zadex/helm/conversation';
```

```html
<div hlmMarker>Today</div>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Use it for events, not messages.

## Don't

- Don't mark every message.

## Accessibility

Add role status for live states such as thinking.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-text-subtle |
| Space and size | space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, font-size-sm, line-height-md |
