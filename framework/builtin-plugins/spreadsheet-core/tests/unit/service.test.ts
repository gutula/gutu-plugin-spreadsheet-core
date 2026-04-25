import { describe, expect, it } from "bun:test";
import {
  emptySummary,
  sanitizeFilename,
  validateCreateInput,
  workbookExportKey,
  workbookYjsKey,
} from "../../src/services/main.service";

describe("sanitizeFilename", () => {
  it("removes illegal XLSX characters", () => {
    expect(sanitizeFilename("Q4 sales / 2026")).toBe("Q4 sales _ 2026");
    expect(sanitizeFilename("plan*<>?:|")).toBe("plan______");
    expect(sanitizeFilename("[bracketed]")).toBe("_bracketed_");
  });
  it("trims and caps length", () => {
    expect(sanitizeFilename("  trimmed  ")).toBe("trimmed");
    expect(sanitizeFilename("a".repeat(300)).length).toBe(200);
  });
  it("handles empty input", () => {
    expect(sanitizeFilename("")).toBe("Untitled");
    expect(sanitizeFilename("   ")).toBe("Untitled");
  });
});

describe("workbook keys", () => {
  it("are deterministic and well-shaped", () => {
    const k1 = workbookExportKey("t1", "abcdef12-3456-7890-abcd-ef1234567890");
    expect(k1).toBe("tenants/t1/spreadsheets/ab/cd/abcdef12-3456-7890-abcd-ef1234567890.xlsx");
    const k2 = workbookYjsKey("t1", "abcdef12-3456-7890-abcd-ef1234567890");
    expect(k2.endsWith(".yjs")).toBe(true);
  });
});

describe("validateCreateInput", () => {
  const base = {
    workbookId: "11111111-1111-1111-1111-111111111111",
    tenantId: "t1",
    title: "My book",
    folder: "",
    createdBy: "user@x.com",
    status: "active" as const,
  };
  it("accepts a valid input", () => {
    expect(validateCreateInput(base)).toBeNull();
  });
  it("rejects empty title", () => {
    expect(validateCreateInput({ ...base, title: "" })).toMatch(/title/);
  });
  it("rejects oversized title", () => {
    expect(validateCreateInput({ ...base, title: "x".repeat(257) })).toMatch(/title/);
  });
  it("rejects traversal in folder", () => {
    expect(validateCreateInput({ ...base, folder: "a/../b" })).toMatch(/traverse/);
  });
});

describe("emptySummary", () => {
  it("matches the blank workbook seed (1000 × 26)", () => {
    const s = emptySummary();
    expect(s.sheetCount).toBe(1);
    expect(s.totalRows).toBe(1000);
    expect(s.totalCols).toBe(26);
    expect(s.totalCells).toBe(26000);
  });
});
