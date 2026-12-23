A single-series bar or line chart on TanStack Charts. For more series, use tanstack-chart with hlmChart and HLM_CHART_THEME.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<hlm-chart type="bar" [data]="months" label="Tasks per month" />
```

## API

| Part | Inputs | Default |
|---|---|---|
| `hlm-chart` | data, type, label | - |

## Do

- Name what is measured.

## Don't

- Don't pass several series to hlm-chart; compose them on tanstack-chart.

## Accessibility

The chart has a name and a hidden data table repeats the values.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-raised, color-border-default, color-text-default |
| Shape, type and depth | border-width-sm, font-sans, font-size-sm |
