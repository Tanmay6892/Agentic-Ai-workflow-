A table with filtering, sorting, selection and paging.

## Usage

```ts
import { HlmDataImports } from '@zadex/helm/data';
```

```html
<div hlmTableContainer>
  <table hlmTable>
    <thead><tr><th [attr.aria-sort]="sort()"><button class="zdx-sort" (click)="table.getColumn('name').toggleSorting()">Project</button></th></tr></thead>
    <tbody>@for (row of table.getRowModel().rows; track row.id) {<tr><td>{{ row.original.name }}</td></tr>}</tbody>
  </table>
</div>
```

## API

| Part | Inputs | Default |
|---|---|---|
| `[hlmTableContainer]` | no inputs | - |
| `table[hlmTable]` | no inputs | - |

## Do

- Keep selection across pages.
- Announce the selected count.

## Don't

- Don't paginate under about 10 rows in production.

## Accessibility

Sort headers are buttons with aria-sort. State, sorting, filtering, selection, column visibility and paging come from TanStack Table (injectTable).

## Tokens

| Part | Tokens |
|---|---|
| Color | color-background-hover, color-border-focus, color-ring-focus |
| Space and size | space-2, space-4 |
| Shape, type and depth | border-width-sm, font-weight-medium, radius-md, ring-width-md |
