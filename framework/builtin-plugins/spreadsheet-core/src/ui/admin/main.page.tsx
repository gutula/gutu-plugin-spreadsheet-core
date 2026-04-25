import React from "react";

/** Settings/help page for spreadsheet-core. The actual editor renders on
 *  the workspace `/spreadsheets` route via the EditorHost component shipped
 *  with `gutu-lib-editor-bridge`. */
export function SpreadsheetCoreAdminPage(): JSX.Element {
  return (
    <section data-plugin-page="spreadsheet-core">
      <h1>Spreadsheet — Settings</h1>
      <p>
        This plugin powers the Spreadsheet workspace. It wraps the open-source
        Univer engine — formulas, conditional formatting, data validation,
        find &amp; replace, comments, freeze panes, charts, pivot tables,
        XLSX import/export — and binds it to the Gutu collaboration runtime
        for realtime multi-user editing.
      </p>
      <h2>What lives here</h2>
      <ul>
        <li>
          <strong>Templates</strong> — a workbook saved with{" "}
          <code>status=&quot;template&quot;</code> appears in the new-workbook gallery.
        </li>
        <li>
          <strong>Default folders</strong> — every tenant can pin folders
          for the breadcrumb sidebar.
        </li>
        <li>
          <strong>Storage routing</strong> — by default, workbook XLSX exports
          and Yjs binaries flow to the tenant&apos;s <em>default</em> backend.
          Override per-folder to send archived books to cold storage.
        </li>
      </ul>
    </section>
  );
}
