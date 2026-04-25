/** `@plugins/spreadsheet-core` — Excel-class spreadsheet editor built on
 *  Univer (open-source Apache-2.0 office suite engine).
 *
 *  Ships the workbook resource, lifecycle actions, policy, and an
 *  `EditorAdapter` that wraps Univer Sheet so the admin shell can mount
 *  the editor through the common bridge.
 *
 *  Activation registers the adapter with `@platform/editor-bridge`. The
 *  admin-panel `/spreadsheets` route then opens any workbook through the
 *  generic `<EditorHost kind="spreadsheet">` component. */

export { SpreadsheetWorkbookResource } from "./resources/main.resource";
export { spreadsheetPolicy } from "./policies/default.policy";
export { createWorkbookAction, archiveWorkbookAction } from "./actions/default.action";
export { uiSurface } from "./ui/surfaces";
export {
  emptySummary,
  sanitizeFilename,
  workbookExportKey,
  workbookYjsKey,
  validateCreateInput,
  type WorkbookInput,
  type WorkbookStatus,
  type WorkbookSummary,
} from "./services/main.service";
export { UniverSheetAdapter } from "./adapter/univer-adapter";
export { default as manifest } from "../package";

import { getEditorBridge } from "@platform/editor-bridge";
import { UniverSheetAdapter } from "./adapter/univer-adapter";

/** Idempotent. Called by the host shell at plugin activate. */
export function register(): void {
  const bridge = getEditorBridge();
  if (!bridge.get("univer-sheet")) {
    bridge.register(new UniverSheetAdapter(), { default: true });
  }
}
