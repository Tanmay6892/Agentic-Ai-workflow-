Shows one item at a time from a short set.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<hlm-carousel [slides]="['Discover', 'Define']" label="Design phases" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-carousel` | slides, label | - |

## Do

- Show position and controls.

## Don't

- Don't auto-advance.
- Don't hide important content in later slides.

## Accessibility

Named region with slide buttons and arrow keys. Built on Embla.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-neutral-subtle, color-text-default |
| Space and size | space-12 |
| Shape, type and depth | font-sans, font-size-md, font-size-xl, font-weight-semibold, line-height-md, radius-xl, size-180 |
