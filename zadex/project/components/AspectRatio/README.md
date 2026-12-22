Holds media at a fixed proportion.

## Usage

```ts
import { HlmContentImports } from '@zadex/helm/content';
```

```html
<hlm-aspect-ratio [ratio]="16 / 9"><img src="cover.jpg" alt="" /></hlm-aspect-ratio>
```

## API

| Input | Values | Default |
|---|---|---|
| see Usage | attributes and parts | - |

## Do

- Use it to prevent layout shift.

## Don't

- Don't crop faces or text.

## Accessibility

Layout only; the content carries its own name.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-neutral-subtle, color-text-subtle |
| Shape, type and depth | font-sans, font-size-md, line-height-md, radius-lg |
