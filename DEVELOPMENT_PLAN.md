# Development Plan

## Current Baseline

This repository now contains a React + TypeScript + MUI prototype for the Ethics & Algorithms Toolkit.

Implemented:

- Vite app scaffold.
- Material UI theme with civic visual direction.
- JHU-aligned visual tokens and institutional app shell.
- Project setup screen.
- Six assessment sections from Part 1.
- Option-card assessment inputs with section evidence notes.
- Data-driven scoring functions for the worksheet matrices identified in Phase 1.
- Part 2 mitigation recommendation mapping.
- Executive risk stack with highest-concern callout.
- Editable mitigation action planning.
- Local browser autosave.
- Leadership-ready review screen with print action and secondary structured JSON export.

Known limitation:

- The source docs reference `Step 7.0 overall risk`, but the worksheet material reviewed does not include a clear scoring method for that step. The prototype currently uses a transparent derived "overall readiness" based on the highest completed risk score. This should be validated with GovEx/JHU before being treated as official.

## Phase 1: Prototype Validation

Goal: prove the worksheet-to-app workflow with real users before adding backend complexity.

Tasks:

- Install dependencies and verify the Vite build.
- Review all scoring matrices against the PDFs line by line.
- Add unit tests for scoring functions and mitigation rules.
- Add inline definitions and examples from the source PDFs.
- Add required-field and incomplete-section indicators.
- Add a print-friendly report view.
- Conduct one walkthrough with a real or sample algorithm assessment.

Exit criteria:

- Users can complete the full Part 1 worksheet in the app.
- Scores match the PDF worksheet logic.
- Recommended mitigations match Part 2 for known scores.
- A reviewer can understand the exported record without opening the PDFs.

## Phase 2: MVP Hardening

Goal: make the app reliable enough for a pilot assessment.

Tasks:

- Replace ad hoc state updates with a form/state pattern if complexity grows.
- Add schema validation for assessment records.
- Add manual score override with required rationale.
- Add mitigation status tracking: accepted, rejected, already in place, not applicable, needs owner.
- Add owner, due date, notes, and evidence fields for mitigations.
- Add PDF or HTML export.
- Add responsive QA pass across desktop, tablet, and mobile.
- Add accessibility pass for keyboard navigation, labels, contrast, and screen reader structure.

Exit criteria:

- Pilot users can save, resume, and export an assessment locally.
- Every calculated score has an explanation and source step.
- Every rejected or overridden recommendation has a rationale.

## Phase 3: Collaboration and Persistence

Goal: support actual organizational review workflows.

Tasks:

- Add backend persistence.
- Add authentication.
- Add roles: contributor, reviewer, approver, admin.
- Add comments and review history.
- Add versioned reassessments.
- Add evidence file uploads or document links.
- Add organization-level project list and status dashboard.

Exit criteria:

- Multiple users can contribute to the same assessment.
- Leadership can review and sign off.
- Assessments have an auditable history.

## Phase 4: Governance Integration

Goal: connect the toolkit to operating processes beyond a standalone app.

Tasks:

- Add admin-editable scoring rule and mitigation libraries.
- Add model/system inventory integration.
- Add procurement checklist export.
- Add CSV/JSON import and export.
- Add trend reporting across assessments.
- Add configurable policy thresholds for launch blocking.

Exit criteria:

- The toolkit can support recurring governance, not just one-off worksheet completion.
- Rule updates can be managed without code changes.
- Assessment data can be reused in oversight and reporting systems.

## Immediate Engineering Priorities

1. Add tests for `src/domain/toolkit.ts`.
2. Validate the scoring tables against source docs.
3. Validate the redesigned workflow with a sample city/public-health use case.
4. Decide whether the Step 7.0 derived readiness method is acceptable or needs a formally approved rule.
5. Add true PDF export and persisted multi-assessment storage.
