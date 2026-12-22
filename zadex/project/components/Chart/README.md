A single-series bar or line chart.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<hlm-chart type="bar" [data]="months" label="Tasks per month" />
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Name what is measured.

## Don't

- Don't use it for more than one series; this version supports one.

## Accessibility

The SVG has a name and a hidden data table repeats the values.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-action-strong, color-border-default, color-text-subtle |
| Shape, type and depth | border-width-sm, font-sans, font-size-sm, ring-width-sm |
