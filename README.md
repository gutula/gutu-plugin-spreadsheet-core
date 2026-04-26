# Spreadsheet (Univer)

<p align="center">
  <img src="./docs/assets/gutu-mascot.png" alt="Gutu mascot" width="220" />
</p>

Excel-class spreadsheet editor built on Univer — formulas, conditional formatting, data validation, charts, pivot tables, XLSX I/O, realtime collab via Yjs.

![Maturity: Scaffolded](https://img.shields.io/badge/Maturity-Scaffolded-6b7280) ![Verification: Build+Typecheck+Lint+Test](https://img.shields.io/badge/Verification-Build%2BTypecheck%2BLint%2BTest-6b7280) ![DB: postgres+sqlite](https://img.shields.io/badge/DB-postgres%2Bsqlite-2563eb) ![Integration Model: Actions+Resources+UI](https://img.shields.io/badge/Integration%20Model-Actions%2BResources%2BUI-6b7280)

## Part Of The Gutu Stack

| Aspect | Value |
| --- | --- |
| Repo kind | First-party plugin |
| Domain group | Content and Experience |
| Default category | Content & Experience / Office Productivity |
| Primary focus | workbooks, spreadsheet editor, formula artifacts |
| Best when | You need a governed domain boundary with explicit contracts and independent release cadence. |
| Composes through | Actions+Resources+UI |

- Gutu keeps plugins as independent repos with manifest-governed boundaries, compatibility channels, and verification lanes instead of hiding everything behind one giant mutable codebase.
- This plugin is meant to compose through explicit actions, resources, jobs, workflows, and runtime envelopes, not through undocumented hook chains.

## What It Does Now

Provides governed workbook records and spreadsheet editing surfaces so teams can use formulas, tables, and analysis artifacts without bypassing platform storage and access controls.

- Exports 2 governed actions: `spreadsheet.workbook.create`, `spreadsheet.workbook.archive`.
- Owns 1 resource contract: `spreadsheet.workbook`.
- Registers a bounded UI surface that can be hosted by the surrounding admin or portal shell.
- Defines a durable data schema contract even though no explicit SQL helper module is exported.

## Maturity

**Maturity Tier:** `Scaffolded`

This tier is justified because unit coverage exists.

## Verified Capability Summary

- Domain group: **Content and Experience**
- Default category: **Content & Experience / Office Productivity**
- Verification surface: **Build+Typecheck+Lint+Test**
- Tests discovered: **1** total files across unit, contract lanes
- Integration model: **Actions+Resources+UI**
- Database support: **postgres + sqlite**

## Dependency And Compatibility Summary

| Field | Value |
| --- | --- |
| Package | `@plugins/spreadsheet-core` |
| Manifest ID | `spreadsheet-core` |
| Repo | [gutu-plugin-spreadsheet-core](https://github.com/gutula/gutu-plugin-spreadsheet-core) |
| Depends On | `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `files-core`, `storage-core` |
| Recommended Plugins | None |
| Capability Enhancing | None |
| Integration Only | None |
| Suggested Packs | None |
| Standalone Supported | Yes |
| Requested Capabilities | `ui.register.workspace`, `api.rest.mount`, `data.write.spreadsheet` |
| Provided Capabilities | `spreadsheet.workbook` |
| Runtime | bun>=1.3.12 |
| Database | postgres, sqlite |
| Integration Model | Actions+Resources+UI |

## Installation Guidance

- Required plugins: `auth-core`, `org-tenant-core`, `role-policy-core`, `audit-core`, `files-core`, `storage-core`
- Recommended plugins: none
- Capability-enhancing plugins: none
- Integration-only plugins: none
- Suggested packs: none
- Standalone supported: yes


## Capability Matrix

| Surface | Count | Details |
| --- | --- | --- |
| Actions | 2 | `spreadsheet.workbook.create`, `spreadsheet.workbook.archive` |
| Resources | 1 | `spreadsheet.workbook` |
| Jobs | 0 | No job catalog exported |
| Workflows | 0 | No workflow catalog exported |
| UI | Present | base UI surface |
| Owned Entities | 0 | No explicit domain catalog yet |
| Reports | 0 | No explicit report catalog yet |
| Exception Queues | 0 | No explicit exception queues yet |
| Operational Scenarios | 0 | No explicit operational scenario matrix yet |
| Settings Surfaces | 0 | No explicit settings surface catalog yet |
| ERPNext Refs | 0 | No direct ERPNext reference mapping declared |

## Quick Start For Integrators

Use this repo inside a **compatible Gutu workspace** or the **ecosystem certification workspace** so its `workspace:*` dependencies resolve honestly.

```bash
# from a compatible workspace that already includes this plugin's dependency graph
bun install
bun run build
bun run test
bun run docs:check
```

```ts
import { manifest, createWorkbookAction, SpreadsheetWorkbookResource, uiSurface } from "@plugins/spreadsheet-core";

console.log(manifest.id);
console.log(createWorkbookAction.id);
console.log(SpreadsheetWorkbookResource.id);
```

Use the root repo scripts for day-to-day work **after the workspace is bootstrapped**, or run the nested package directly from `framework/builtin-plugins/spreadsheet-core` if you need lower-level control.

## Current Test Coverage

- Root verification scripts: `bun run build`, `bun run typecheck`, `bun run lint`, `bun run test`, `bun run test:unit`, `bun run docs:check`
- Unit files: 1
- Contracts files: 0
- Integration files: 0
- Migrations files: 0

## Known Boundaries And Non-Goals

- Not a monolithic website builder or headless-CMS replacement beyond the specific content surfaces exported here.
- Not a generic front-end framework; UI behavior remains bounded to the plugin’s declared resources and surfaces.
- Cross-plugin composition should use Gutu command, event, job, and workflow primitives. This repo should not be documented as exposing a generic WordPress-style hook system unless one is explicitly exported.

## Recommended Next Milestones

- Deepen workbook versioning, import or export diagnostics, and calculation recovery as spreadsheet usage becomes operational.
- Clarify embedded chart, pivot, and file lifecycle boundaries where workbooks become source data for dashboards or reports.
- Deepen publishing, review, search, or portal flows where current resources and actions already suggest the next stable step.
- Add richer admin and operator guidance once the domain lifecycle hardens.
- Add targeted integration coverage once the current lifecycle path is stable enough to benefit from end-to-end assertions.
- Add explicit migration or rollback coverage if this domain becomes more operationally sensitive.
- Promote important downstream reactions into explicit commands, jobs, or workflow steps instead of relying on implicit coupling.
- Broaden the admin entry surface only if operators need more than the current embedded view or resource listing.

## More Docs

See [DEVELOPER.md](./DEVELOPER.md), [TODO.md](./TODO.md), [SECURITY.md](./SECURITY.md), [CONTRIBUTING.md](./CONTRIBUTING.md). The internal domain sources used to build those docs live under:

- `plugins/gutu-plugin-spreadsheet-core/framework/builtin-plugins/spreadsheet-core/docs/AGENT_CONTEXT.md`
- `plugins/gutu-plugin-spreadsheet-core/framework/builtin-plugins/spreadsheet-core/docs/BUSINESS_RULES.md`
- `plugins/gutu-plugin-spreadsheet-core/framework/builtin-plugins/spreadsheet-core/docs/EDGE_CASES.md`
- `plugins/gutu-plugin-spreadsheet-core/framework/builtin-plugins/spreadsheet-core/docs/FLOWS.md`
- `plugins/gutu-plugin-spreadsheet-core/framework/builtin-plugins/spreadsheet-core/docs/GLOSSARY.md`
- `plugins/gutu-plugin-spreadsheet-core/framework/builtin-plugins/spreadsheet-core/docs/MANDATORY_STEPS.md`
