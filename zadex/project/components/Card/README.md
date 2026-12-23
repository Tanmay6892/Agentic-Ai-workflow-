Groups related content and its actions.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<section hlmCard>
  <div hlmCardHeader><h3 hlmCardTitle>Invite your team</h3><p hlmCardDescription>Collaborators can edit.</p></div>
  <div hlmCardContent>3 of 10 seats used.</div>
  <div hlmCardFooter><button hlmBtn>Invite</button></div>
</section>
```

## API

| Input | Values | Default |
|---|---|---|
| size | default, sm | default |

## Do

- Give each card one subject.

## Don't

- Don't nest cards.

## Accessibility

Use section and a heading level that fits the page.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-raised, color-border-overlay, color-text-default, color-text-subtle |
| Space and size | space-16, space-24, space-4, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-lg, font-size-md, font-weight-medium, line-height-lg, line-height-md, radius-xl, shadow-control |
