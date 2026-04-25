import { defineResource } from "@platform/schema";
import { z } from "zod";
import { spreadsheetWorkbooks } from "../../db/schema";

export const SpreadsheetWorkbookResource = defineResource({
  id: "spreadsheet.workbook",
  table: spreadsheetWorkbooks,
  contract: z.object({
    id: z.string().uuid(),
    tenantId: z.string().uuid(),
    title: z.string().min(1),
    folder: z.string(),
    createdBy: z.string(),
    status: z.enum(["active", "archived", "template", "deleted"]),
    exportAdapter: z.string(),
    exportObjectKey: z.string(),
    yjsAdapter: z.string(),
    yjsObjectKey: z.string(),
    summary: z.record(z.string(), z.unknown()),
    exportSizeBytes: z.number().int().nonnegative(),
    yjsSizeBytes: z.number().int().nonnegative(),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
  fields: {
    title: { searchable: true, sortable: true, label: "Title" },
    folder: { filter: "text", searchable: true, label: "Folder" },
    createdBy: { sortable: true, label: "Author" },
    status: { filter: "select", label: "Status" },
    exportSizeBytes: { sortable: true, label: "Export size" },
    updatedAt: { sortable: true, label: "Updated" },
    createdAt: { sortable: true, label: "Created" },
  },
  admin: {
    autoCrud: true,
    defaultColumns: ["title", "folder", "createdBy", "status", "updatedAt"],
  },
  portal: { enabled: false },
});
