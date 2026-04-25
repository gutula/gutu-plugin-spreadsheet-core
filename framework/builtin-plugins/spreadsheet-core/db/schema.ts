import { bigint, jsonb, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/** A workbook record. The actual bytes (XLSX export + Yjs update binary)
 *  live in the storage layer (`gutu-lib-storage`); this row carries the
 *  metadata needed to list, filter, and route reads back to the right
 *  storage backend. */
export const spreadsheetWorkbooks = pgTable("spreadsheet_workbooks", {
  id: uuid("id").primaryKey(),
  tenantId: uuid("tenant_id").notNull(),
  /** Display title — defaults to "Untitled" until user renames. */
  title: text("title").notNull(),
  /** Folder path or empty for root. */
  folder: text("folder").notNull().default(""),
  /** Authoring user. */
  createdBy: text("created_by").notNull(),
  /** ISO category — permanent, archived, template, deleted. */
  status: text("status").notNull().default("active"),
  /** Storage backend slug + object key for the XLSX export. */
  exportAdapter: text("export_adapter").notNull(),
  exportObjectKey: text("export_object_key").notNull(),
  /** Storage backend slug + object key for the Yjs binary update —
   *  the source of truth for live editing. */
  yjsAdapter: text("yjs_adapter").notNull(),
  yjsObjectKey: text("yjs_object_key").notNull(),
  /** Cheap denormalized summary for list views (sheet count, row count,
   *  cell count, last cursor, last user). */
  summary: jsonb("summary").notNull().default({}),
  /** Bytes of the XLSX export at last save — used to drive the dirty/clean
   *  indicator and to detect corrupt rows. */
  exportSizeBytes: bigint("export_size_bytes", { mode: "number" }).notNull().default(0),
  yjsSizeBytes: bigint("yjs_size_bytes", { mode: "number" }).notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});
