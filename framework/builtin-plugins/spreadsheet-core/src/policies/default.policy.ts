import { definePolicy } from "@platform/permissions";

export const spreadsheetPolicy = definePolicy({
  id: "spreadsheet-core.default",
  rules: [
    { permission: "spreadsheet.workbook.read", allowIf: ["role:admin", "role:operator", "role:member"] },
    { permission: "spreadsheet.workbook.create", allowIf: ["role:admin", "role:operator", "role:member"], audit: true },
    { permission: "spreadsheet.workbook.update", allowIf: ["role:admin", "role:operator", "role:member"] },
    { permission: "spreadsheet.workbook.delete", allowIf: ["role:admin", "role:operator"], requireReason: true, audit: true },
    { permission: "spreadsheet.workbook.export", allowIf: ["role:admin", "role:operator", "role:member"], audit: true },
    { permission: "spreadsheet.workbook.import", allowIf: ["role:admin", "role:operator", "role:member"], audit: true },
  ],
});
