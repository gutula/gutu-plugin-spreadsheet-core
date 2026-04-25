import { definePackage } from "@platform/kernel";

export default definePackage({
  id: "spreadsheet-core",
  kind: "app",
  version: "0.1.0",
  displayName: "Spreadsheet (Univer)",
  defaultCategory: {
    id: "content_experience",
    label: "Content & Experience",
    subcategoryId: "office_productivity",
    subcategoryLabel: "Office Productivity",
  },
  description:
    "Excel-class spreadsheet editor built on Univer — formulas, conditional formatting, data validation, charts, pivot tables, XLSX I/O, realtime collab via Yjs.",
  extends: [],
  dependsOn: ["auth-core", "org-tenant-core", "role-policy-core", "audit-core", "files-core", "storage-core"],
  optionalWith: ["collab-realtime"],
  conflictsWith: [],
  providesCapabilities: ["spreadsheet.workbook"],
  requestedCapabilities: ["ui.register.workspace", "api.rest.mount", "data.write.spreadsheet"],
  ownsData: ["spreadsheet.workbook"],
  extendsData: [],
  slotClaims: [],
  trustTier: "first-party",
  reviewTier: "R1",
  isolationProfile: "same-process-trusted",
  compatibility: {
    framework: "^0.1.0",
    runtime: "bun>=1.3.12",
    db: ["postgres", "sqlite"],
  },
});
