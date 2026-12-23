A file in a message or composer.

## Usage

```ts
import { HlmConversationImports } from '@zadex/helm/conversation';
```

```html
<div hlmAttachment>
  <div hlmAttachmentMedia>...</div>
  <div hlmAttachmentContent><div hlmAttachmentTitle>notes.pdf</div></div>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmAttachment]` | no inputs | - |
| `[hlmAttachmentMedia]` | no inputs | - |
| `[hlmAttachmentContent]` | no inputs | - |
| `[hlmAttachmentTitle]` | no inputs | - |

## Do

- Show type, size and upload state.

## Don't

- Don't hide the remove action.

## Accessibility

Use aria-busy while uploading and name the remove button.

## Tokens

| Part | Tokens |
|---|---|

