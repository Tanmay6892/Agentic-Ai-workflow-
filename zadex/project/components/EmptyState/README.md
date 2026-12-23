Explains why there is nothing here and what to do next.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
import { HlmButtonImports } from '@zadex/helm/button';
```

```html
<div hlmEmpty>
  <div hlmEmptyMedia><ng-icon name="phosphorFolder" /></div>
  <h3 hlmEmptyTitle>No projects yet</h3>
  <p hlmEmptyDescription>Create a project to get started.</p>
  <button hlmBtn>Create project</button>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| parts | hlmEmpty, Media, Title, Description | - |

## Do

- Offer the next action.
- Tell first use apart from no search results.

## Don't

- Don't blame the person.

## Accessibility

The icon is decorative; the heading carries the message.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-neutral-subtle, color-border-default, color-text-default, color-text-subtle |
| Space and size | control-height-lg, icon-size-md, space-12, space-32, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-lg, font-size-md, font-weight-medium, line-height-lg, line-height-md, radius-lg, radius-xl, size-360 |
