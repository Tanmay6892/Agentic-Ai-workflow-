Search and filters that narrow a list or table.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
import { HlmFormImports } from '@zadex/helm/forms';
import { HlmDropdownMenuImports } from '@zadex/helm/dropdown-menu';
```

```html
<div hlmFilterBar>
  <input hlmInput type="search" aria-label="Search projects" />
  <button hlmFilterChip [hlmDropdownMenuTrigger]="status">Status</button>
  <span class="zdx-filter-count" role="status">4 results</span>
</div>
```

## API

| Input | Values | Default |
|---|---|---|
| parts | hlmFilterBar, hlmFilterChip | - |

## Do

- Show the applied value on the chip and the result count.
- Offer one Clear filters action.

## Don't

- Don't clear filters on navigation back.

## Accessibility

Role search. The count is a status, so changes are announced.

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-default, color-background-hover, color-border-focus, color-border-strong, color-ring-focus, color-text-default, color-text-subtle |
| Space and size | control-height-sm, space-10, space-6, space-8 |
| Shape, type and depth | border-width-sm, font-sans, font-size-md, line-height-md, radius-full, ring-width-md, size-220 |
