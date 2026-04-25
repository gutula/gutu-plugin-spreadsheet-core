import { defineAction } from "@platform/schema";
import { z } from "zod";
import {
  emptySummary,
  sanitizeFilename,
  workbookExportKey,
  workbookYjsKey,
  validateCreateInput,
  type WorkbookInput,
} from "../services/main.service";

/** Provision a new workbook record + storage keys. The handler is pure —
 *  the actual storage put is performed by the admin-panel REST handler so
 *  it can stream the bytes directly. */
export const createWorkbookAction = defineAction({
  id: "spreadsheet.workbook.create",
  input: z.object({
    workbookId: z.string().uuid(),
    tenantId: z.string().uuid(),
    title: z.string().min(1),
    folder: z.string().default(""),
    createdBy: z.string().min(1),
    status: z.enum(["active", "archived", "template", "deleted"]).default("active"),
  }),
  output: z.object({
    ok: z.literal(true),
    title: z.string(),
    sanitizedFilename: z.string(),
    exportObjectKey: z.string(),
    yjsObjectKey: z.string(),
    summary: z.object({
      sheetCount: z.number(),
      totalRows: z.number(),
      totalCols: z.number(),
      totalCells: z.number(),
    }),
  }),
  permission: "spreadsheet.workbook.create",
  idempotent: true,
  audit: true,
  handler: ({ input }) => {
    const wb = input as WorkbookInput;
    const err = validateCreateInput(wb);
    if (err) throw new Error(err);
    return {
      ok: true,
      title: wb.title,
      sanitizedFilename: sanitizeFilename(wb.title) + ".xlsx",
      exportObjectKey: workbookExportKey(wb.tenantId, wb.workbookId),
      yjsObjectKey: workbookYjsKey(wb.tenantId, wb.workbookId),
      summary: emptySummary(),
    } as const;
  },
});

/** Mark a workbook archived. Soft delete — `status='deleted'` is enforced
 *  by `delete` separately for hard removal. */
export const archiveWorkbookAction = defineAction({
  id: "spreadsheet.workbook.archive",
  input: z.object({
    workbookId: z.string().uuid(),
    actor: z.string(),
    reason: z.string().min(3).optional(),
  }),
  output: z.object({ ok: z.literal(true), nextStatus: z.literal("archived") }),
  permission: "spreadsheet.workbook.update",
  idempotent: true,
  audit: true,
  handler: () => ({ ok: true, nextStatus: "archived" } as const),
});
