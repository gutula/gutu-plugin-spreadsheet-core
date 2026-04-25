/** Spreadsheet workbook lifecycle service.
 *
 *  Pure functions over typed inputs — no I/O. Calling code (action
 *  handlers, REST routes) does the actual storage round-trips and DB
 *  writes; this module is here for the policy/contract logic that has
 *  to be tested without infrastructure.
 *
 *  Key invariants:
 *   - A blank workbook always seeds with one sheet of 1000 rows × 26 cols.
 *   - Filenames sanitize to keep XLSX-compatibility (no `[]:*?/\` characters).
 *   - Title can be longer than the filename — filename is derived for
 *     download Content-Disposition only.
 */

export type WorkbookStatus = "active" | "archived" | "template" | "deleted";

export interface WorkbookInput {
  workbookId: string;
  tenantId: string;
  title: string;
  folder: string;
  createdBy: string;
  status: WorkbookStatus;
  /** Sheet count + cell count summary, computed by the editor at save time. */
  summary?: WorkbookSummary;
}

export interface WorkbookSummary {
  sheetCount: number;
  totalRows: number;
  totalCols: number;
  totalCells: number;
  /** Last user that successfully saved. */
  lastSavedBy?: string;
  /** Last revision id (`Y.encodeStateVector(doc)` snapshotted as base64). */
  lastRevisionId?: string;
}

const ILLEGAL_FILENAME_CHARS = /[\\/:*?"<>|\[\]]/g;

export function sanitizeFilename(title: string): string {
  return title.replace(ILLEGAL_FILENAME_CHARS, "_").trim().slice(0, 200) || "Untitled";
}

/** Compute the storage object key for an exported workbook (deterministic
 *  + traversal-safe). Must match the validator in `gutu-lib-storage`. */
export function workbookExportKey(tenantId: string, workbookId: string): string {
  return `tenants/${tenantId}/spreadsheets/${workbookId.slice(0, 2)}/${workbookId.slice(2, 4)}/${workbookId}.xlsx`;
}

export function workbookYjsKey(tenantId: string, workbookId: string): string {
  return `tenants/${tenantId}/spreadsheets/${workbookId.slice(0, 2)}/${workbookId.slice(2, 4)}/${workbookId}.yjs`;
}

export function emptySummary(): WorkbookSummary {
  return {
    sheetCount: 1,
    totalRows: 1000,
    totalCols: 26,
    totalCells: 26000,
  };
}

/** Validate a workbook-create input. Returns null if valid, error string if not. */
export function validateCreateInput(input: WorkbookInput): string | null {
  if (input.title.length === 0 || input.title.length > 256) {
    return "title must be 1–256 characters";
  }
  if (input.folder.length > 256) return "folder path too long";
  // Reject `..` traversal in folder strictly.
  if (input.folder.split("/").some((seg) => seg === "..")) return "folder cannot traverse";
  if (!["active", "archived", "template", "deleted"].includes(input.status))
    return "invalid status";
  return null;
}
