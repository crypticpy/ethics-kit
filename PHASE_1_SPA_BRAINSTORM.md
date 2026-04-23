# Phase 1: Ethical AI Toolkit SPA Brainstorm

## Source Material Reviewed

- `source_docs/overview.pdf`: toolkit purpose, intended government users, algorithm use cases, and glossary concepts.
- `source_docs/part_1.pdf`: detailed risk assessment process.
- `source_docs/part_1_worksheet.pdf`: condensed worksheet form fields and scoring outputs.
- `source_docs/part_2.pdf`: mitigation matching rules and mitigation detail content.
- `source_docs/appendices.pdf`: supporting data questions and bias background.

## Product Framing

The current PDFs are not just informational documents. They define a guided assessment workflow:

1. Capture context about an algorithm or automated decision system.
2. Assess risk across impact, appropriate data use, accountability, third-party methodology, historic bias, and technical bias.
3. Convert selected scores into a risk profile.
4. Map that risk profile to recommended mitigations.
5. Produce a practical record that program managers can understand, sign off on, and revisit.

The SPA should therefore feel less like a static form and more like a decision-support workspace.

## Primary Users

- Program managers evaluating a proposed or existing algorithm.
- Data, analytics, procurement, or legal staff contributing evidence.
- Community engagement or equity staff reviewing public impact.
- Leadership reviewing final risk profile and mitigation plan.

## Recommended SPA Shape

Use a single-page React app with a persistent shell:

- Left navigation drawer for assessment sections.
- Top app bar with project name, save status, export, and review actions.
- Main workspace with one focused section at a time.
- Right-side contextual panel for definitions, examples, scoring rationale, and source guidance.
- Summary dashboard that updates as the user completes sections.

This structure fits Material Design well: clear hierarchy, predictable navigation, elevated surfaces, cards, chips, dialogs, snackbars, progress indicators, and accessible form controls.

## Information Architecture

### 1. Start / Project Setup

Collect baseline context before risk scoring:

- Algorithm name.
- Agency or team.
- Lifecycle stage: idea, procurement, pilot, production, renewal.
- Build type: in-house, vendor, adapted third-party, unknown.
- Decision domain: benefits, public safety, health, inspections, education, workforce, transportation, other.
- Short plain-language description.
- Intended decision or action.
- Impacted communities or populations.
- Data sources.

This helps users avoid jumping into scoring without shared context.

### 2. Risk Assessment Wizard

Represent Part 1 as six guided modules:

- Impact risk.
- Appropriate data use risk.
- Accountability risk.
- Third-party methodology risk.
- Historic bias risk.
- Technical bias risk.

Each module should include:

- Short explanatory intro.
- Plain-language prompt.
- Inputs from the worksheet.
- "Why this matters" helper text from the detailed PDF.
- "Evidence / notes" field.
- Optional file/link attachment metadata.
- Auto-calculated score where the toolkit provides a matrix.
- Manual override option with required justification.

### 3. Risk Profile Dashboard

Show results as soon as scores are available:

- Risk summary cards by section.
- Overall risk status.
- Heatmap/table of low, medium, high, significant, extreme values.
- Missing information checklist.
- Flags for high-risk blockers.
- Timeline/review status.

Avoid making this just a color-coded dashboard. Use text labels, icons, and explanations so it remains accessible and defensible.

### 4. Mitigation Planner

Convert Part 2 into a rules-driven mitigation recommendation engine:

- Match each assessment score to recommended mitigations.
- Deduplicate repeated mitigations.
- Group mitigations by theme: community governance, public transparency, data quality, human oversight, auditing, procurement controls, implementation pause/escalation.
- Let users mark each mitigation as accepted, rejected, already in place, not applicable, or needs owner.
- Require rationale for rejected or not-applicable recommendations.
- Track owner, due date, status, and evidence.

### 5. Review / Export

Generate a concise report:

- Project context.
- Completed scoring answers.
- Risk profile.
- Mitigation plan.
- Open questions.
- Sign-off section.
- Export to PDF/HTML/JSON.

The JSON export matters because it allows later migration into a database, audit store, or reporting system.

## Material Design Application

### Layout

- Use a responsive Material shell with `AppBar`, `Drawer`, `Container`, `Grid`, `Stack`, and `Card`.
- Desktop: persistent left drawer plus optional right guidance panel.
- Tablet: collapsible drawer, guidance panel below current form.
- Mobile: bottom navigation or modal drawer, one-card-at-a-time sections.

### Navigation

- Use a non-linear section navigator once setup is complete, but mark dependencies clearly.
- Use progress indicators per module rather than one giant page scroll.
- Consider MUI Stepper for the assessment workflow because the toolkit has numbered steps, but do not overfit to Stepper if long labels or branching logic make it awkward.

### Form Controls

- Use radio groups for single-choice risk ratings.
- Use checkbox groups for impact types.
- Use text areas for narrative answers and evidence.
- Use chips for selected impacted groups, data sources, and mitigation statuses.
- Use tables only where scoring matrices are genuinely useful.
- Use dialogs sparingly for definitions, override confirmation, and sign-off.

### Visual Language

- Use a civic, trust-oriented palette rather than generic tech purple.
- Suggested direction: deep blue or slate primary, warm gold/amber tertiary for caution, green for completed safeguards, red only for severe blockers.
- Use Material color roles rather than hard-coded ad hoc colors.
- Keep risk color semantics consistent: neutral/incomplete, low, medium, high, extreme.

### Accessibility

- All risk states need text labels, not color alone.
- Use clear focus states and keyboard-friendly form flow.
- Use WCAG-conscious contrast for all status chips and cards.
- Keep language plain and avoid unexplained statistical jargon.
- Add "explain this score" affordances for every calculated result.

## Data Model Sketch

Core entities:

- `AssessmentProject`: metadata, lifecycle stage, owner, status.
- `AssessmentAnswer`: step id, value, notes, confidence, evidence refs.
- `RiskScore`: score id, source steps, calculated value, override value, override rationale.
- `MitigationRecommendation`: mitigation id, triggering score/rule, status, owner, due date, notes.
- `ReviewRecord`: reviewer, date, decision, comments.

The scoring rules should live as data/configuration, not hard-coded inside React components. That makes the toolkit easier to update if GovEx or Johns Hopkins revises the worksheet.

## Scoring Rule Candidates

The app can automate these tables from the PDFs:

- Step 1.4: overall impact risk from scope and direction.
- Step 2.3: appropriate data use risk from consistency/compatibility and reputation/perception.
- Step 3.2.3: accessibility score from explainability and auditability.
- Step 3.3: accountability risk from automation and accessibility.
- Step 4.2: third-party methodology risk from point total.
- Step 6.1.3: representativeness and inaccuracy risk.
- Step 6.2.3: training risk from actual and desired training data source.
- Step 6.3: methodology risk from third-party methodology and training risk.
- Step 6.4: overall technical bias risk.
- Part 2: mitigation recommendations from selected risk levels.

Open issue: Part 2 references Step 7.0 overall risk, but the worksheet excerpt does not show a Step 7 scoring method. We should either locate that logic in the source material with additional review or define a transparent derived overall-risk method with stakeholder approval.

## High-Value UX Improvements Over PDFs

- Inline examples: show examples next to each rating instead of forcing users to scan the PDF.
- Progressive disclosure: hide scoring matrices until the user needs them.
- Auto-save: prevent loss during multi-person assessment sessions.
- Confidence markers: let teams mark "known", "estimated", or "unknown".
- Review prompts: flag risky combinations like high automation plus hard auditability.
- Mitigation traceability: every recommendation should say which answer triggered it.
- Exportable audit trail: every override needs a rationale.
- Reassessment mode: duplicate an assessment and compare prior/current risk.

## MVP Scope

MVP should avoid collaboration and backend complexity until the workflow is validated.

- React + TypeScript + MUI.
- Local browser persistence first.
- Project setup screen.
- All Part 1 worksheet inputs.
- Deterministic scoring engine for known matrices.
- Mitigation matching from Part 2.
- Summary dashboard.
- Printable/exportable report.

## Later Phases

- Authentication and team collaboration.
- Backend persistence.
- Role-based review/sign-off.
- Evidence file uploads.
- Versioned assessment history.
- Admin-editable scoring rules and mitigation library.
- CSV/JSON import/export.
- Integration with procurement or model inventory systems.

## Suggested Technical Direction

- `Vite` for the React app scaffold.
- `TypeScript` for scoring safety.
- `@mui/material` and `@mui/icons-material` for Material components.
- `react-hook-form` plus schema validation for complex forms.
- `zustand` or `Redux Toolkit` for assessment state.
- Rule configuration in `src/domain/toolkitRules.ts` or JSON.
- Unit tests for scoring matrices before UI polish.

## Initial Screen Concepts

### Landing Screen

"Assess algorithm risk before launch"

Hero card with a short explanation, start/resume buttons, and a visual preview of the six risk areas.

### Assessment Workspace

Left drawer:

- Project setup.
- Impact.
- Data use.
- Accountability.
- Third party.
- Historic bias.
- Technical bias.
- Mitigations.
- Review/export.

Main card:

- Current step question.
- Choices.
- Notes/evidence.
- Calculated result.

Right panel:

- Definition.
- Example.
- Source reference.
- Related mitigations, once available.

### Dashboard

Cards:

- Overall readiness.
- Highest risk area.
- Missing answers.
- Required mitigations.
- Review status.

## Key Design Principle

The app should not make ethical assessment feel mechanically automated. It should make the reasoning easier to see, the scoring easier to complete, and the mitigation obligations harder to ignore.
