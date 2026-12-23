The steps an AI agent took, with their status.

## Usage

```ts
import { HlmConversationImports } from '@zadex/helm/conversation';
```

```html
<ol hlmTrace>
  <li hlmTraceStep>Searched notes</li>
  <li hlmTraceStep status="running">Writing summary</li>
</ol>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `ol[hlmTrace]` | no inputs | - |
| `li[hlmTraceStep]` | status | - |

## Do

- Use plain words for each step.
- Let people collapse it.

## Don't

- Don't show raw logs.

## Accessibility

Ordered list; word the status, don't rely on the dot.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-background-danger-strong, color-background-success-strong, color-border-default, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | space-12, space-20, space-4, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-full, ring-width-md |
