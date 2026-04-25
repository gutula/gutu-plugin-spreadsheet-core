import { defineUiSurface } from "@platform/ui-shell";
import { SpreadsheetCoreAdminPage } from "./admin/main.page";

export const uiSurface = defineUiSurface({
  embeddedPages: [
    {
      shell: "admin",
      route: "/admin/spreadsheet",
      component: SpreadsheetCoreAdminPage,
      permission: "spreadsheet.workbook.read",
    },
  ],
  widgets: [],
});
