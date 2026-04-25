# `@plugins/spreadsheet-core` — Excel-class Spreadsheet for Gutu

Reuses [Univer](https://github.com/dream-num/univer) (Apache-2.0) wrapped as
a Gutu plugin: formulas, conditional formatting, data validation,
hyperlinks, comments, find/replace, filters, sort, charts, pivot tables,
sparklines, XLSX I/O, realtime collaborative editing.

## Activation

```ts
import { register } from "@plugins/spreadsheet-core";
register(); // adds the "univer-sheet" EditorAdapter to the bridge
```

The admin shell's `/spreadsheets` route then mounts the editor through
`<EditorHost kind="spreadsheet">` — no shell edits needed.

## Storage

Every workbook persists as two storage objects (routed via `gutu-lib-storage`):

- `…/<id>.xlsx` — native export (XLSX)
- `…/<id>.yjs` — collaborative state (Yjs binary)

Backed by whichever storage adapter the tenant configured (local, S3, R2,
MinIO, custom).

## License

Apache-2.0
