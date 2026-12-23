Lays out sender, bubble and metadata.

## Usage

```ts
import { HlmConversationImports } from '@zadex/helm/conversation';
```

```html
<div hlmMessage align="end">
  <div hlmMessageContent><div hlmBubble variant="default">Hello</div></div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmMessage]` | align | - |
| `[hlmMessageContent]` | no inputs | - |
| `[hlmBubble]` | variant | - |

## Do

- Identify AI messages clearly.

## Don't

- Don't repeat the avatar on every consecutive line.

## Accessibility

Keep the sender in text for screen readers.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-text-subtle |
| Space and size | space-4, space-8 |
| Shape, type and depth | font-sans, font-size-md, font-size-sm, line-height-md |
