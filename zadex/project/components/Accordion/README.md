Stacked sections that open to show detail.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<div hlmAccordion>
  <div hlmAccordionItem>
    <hlm-accordion-trigger>Can I change plans?</hlm-accordion-trigger>
    <brn-accordion-content><div class="zdx-accordion-body">Yes.</div></brn-accordion-content>
  </div>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| type | single, multiple | single |
| isOpened | boolean, on an item | false |

## Do

- Write headings that answer "is this the section I need?".

## Don't

- Don't hide content most people must read.

## Accessibility

Headings with buttons that report aria-expanded.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-border-default, color-border-focus, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | icon-size-md, space-16 |
| Shape, type and depth | border-width-sm, brn-accordion-content-height, font-sans, font-size-md, font-weight-medium, line-height-md, radius-md, ring-width-md |
