# UI/UX Redesign Assessment

## Context

This app is part of a Johns Hopkins University / GovEx / CDC data-program context. The interface should therefore feel:

- Institutionally credible.
- Public-sector practical.
- Health/data-governance literate.
- Accessible and review-ready.
- Elegant enough to serve as a showcase project, but not so stylized that it distracts from accountable decision-making.

## Brand References Reviewed

- Johns Hopkins University color guidelines: https://brand.jhu.edu/visual-identity/colors/
- Johns Hopkins University typography guidelines: https://brand.jhu.edu/visual-identity/typography/
- Johns Hopkins University visual identity guidance: https://brand.jhu.edu/visual-identity/
- Johns Hopkins University photography/videography guidance: https://brand.jhu.edu/visual-identity/photography-videography/
- GovEx site and positioning: https://govex.jhu.edu/
- Bloomberg Philanthropies City Data Alliance overview: https://bloombergcities.jhu.edu/program/CDA2026/about
- CDC Data Modernization overview: https://www.cdc.gov/data-modernization/php/about/index.html
- CDC preferred color pairings / 508-tested theme palette: https://www.cdc.gov/wcms/4.0/cdc-wp/page-and-site-options/preferred-color-pairings.html

## Current UI Assessment

### What Works

- The current app has a sound functional spine: project setup, guided worksheet sections, live risk profile, mitigation recommendations, and JSON export.
- The persistent left navigation and right-side risk panel are appropriate for a long-form assessment workflow.
- The use of TypeScript scoring rules gives the UI credible decision-support behavior rather than just static form capture.
- The current typography choice already aligns directionally with JHU guidance: `Source Serif 4` and `Work Sans` are approved open-source JHU brand typefaces.
- The current palette is civic and calm, avoiding generic AI-app purple.

### What Feels Wonky

- The app does not yet feel specifically Johns Hopkins. The current blue is close in spirit, but it is not the official Heritage Blue `#002D72`, and the palette lacks the crisp JHU contrast system.
- The hero area is oversized relative to the working task. It competes with the form instead of orienting the user and getting out of the way.
- The form controls read like default Material UI controls. They are usable but not crafted.
- The risk panel is too dense and visually repetitive. Every row has similar weight, so the highest risks do not command attention.
- The workflow treats every section similarly even though the user intent differs: intake, scoring, explanation, mitigation planning, and final review need distinct layouts.
- The mitigation planner is card-based but not action-oriented. It does not yet feel like a plan with owners, status, priority, and next steps.
- The export view is developer-oriented JSON. Useful internally, but not acceptable as the main review output for leadership or program teams.
- The app lacks institutional framing: no co-brand masthead, program identity, source-document provenance, or public-sector trust signals.
- The background gradient and rounded-card treatment are pleasant but too generic. It does not yet look like a GovEx/JHU/CDC-quality product.

## World-Class Design Direction

### Visual Positioning

The product should feel like a policy-grade assessment cockpit, not a SaaS form builder. The strongest design direction is:

- JHU-led institutional identity.
- GovEx civic delivery language.
- CDC data-modernization clarity and accessibility discipline.
- Material Design interaction patterns underneath, but visually customized enough to avoid a stock MUI feel.

### Color System

Use JHU as the primary system and CDC as a supporting public-health data cue.

Recommended core palette:

- `Heritage Blue #002D72`: primary app bar, masthead, primary buttons, important headers.
- `Spirit Blue #68ACE5`: secondary surfaces, selected navigation accents, informational highlights.
- `Gold #F1C400`: sparing attention color for progress, calls to action, or key metrics.
- `Homewood Green #008767`: success/safeguard states.
- `Sable #31261D`: primary text instead of pure black where appropriate.
- `White #FFFFFF`: main content surfaces.
- `CDC Blue #005EAA`: optional data-program accent, especially for public-health interoperability or CDC-specific callouts.
- `CDC Teal #00695C` or JHU `Mint Green #86C8BC`: data-quality / health-equity supporting accent.

Risk colors should be semantic but restrained:

- Incomplete: neutral gray.
- Low: Homewood Green / light green surface.
- Medium/moderate/substantial: Gold or Amber surface with dark text.
- Significant/high/extreme: Dark Red / Red-Orange family, used sparingly.

Avoid:

- Reducing the app to traffic-light badges.
- Overusing Gold as decoration.
- Using Spirit Blue behind white text, because JHU guidance notes accessibility constraints for some blue/white pairings.

### Typography

Keep:

- `Source Serif 4` for page titles, report headings, and institutional moments.
- `Work Sans` for body, forms, tables, labels, and navigation.

Consider adding:

- `Oswald` only for small section numerals or compact overline labels if a stronger editorial system is needed.

Avoid:

- Too many typefaces.
- Overlarge serif headings inside every form card.
- Default MUI typography scale without a product-specific rhythm.

### Layout Style

Move from "single hero plus cards" to a more deliberate assessment workspace:

- Slim institutional masthead at top.
- Compact project header below masthead with project name, status, save state, and export/review actions.
- Left rail for sections with completion, warnings, and section grouping.
- Main step canvas with one or two focused tasks per screen.
- Right insight rail that changes based on context: score explanation, evidence prompts, source guidance, and triggered mitigations.
- Review dashboard as a distinct mode, not another form page.

### Interaction Feel

World-class here means calm, precise, and confidence-building:

- Section transitions should be subtle and purposeful.
- Calculated scores should animate only enough to signal change.
- Risk escalations should feel serious, not alarming.
- Every automated recommendation should expose reasoning.
- Users should always know what is complete, what is missing, and what needs review.

## Priority Improvement List

### 1. Brand-Aligned Theme Pass

- Replace the current custom blue with JHU Heritage Blue.
- Add formal design tokens for JHU/CDC colors.
- Define risk-specific surface/text/border tokens instead of relying on default MUI chip colors.
- Update global radius, shadows, borders, and surface colors to feel less generic.
- Add a subtle JHU-compatible background system: white content canvas, Heritage Blue masthead, very light blue/gray page background.

### 2. Institutional Masthead and Co-Branding

- Add a top masthead that reads like a JHU/GovEx product, not a generic prototype.
- Include text-based identity now; only use official logos once logo usage rights and lockup rules are confirmed.
- Add provenance line: "Based on the Ethics & Algorithms Toolkit beta materials."
- Add partner/program language carefully: GovEx, City Data Alliance, CDC data program context, depending on approved naming.

### 3. Navigation Redesign

- Group navigation into phases: Context, Assess, Manage, Review.
- Show each section's completion state and highest risk in the nav.
- Add sticky "Next required item" behavior.
- Make incomplete sections visually distinct without clutter.
- Add a "Review blockers" shortcut when high/extreme risk appears.

### 4. Form Experience Upgrade

- Replace long radio lists with designed option cards for major decisions.
- Add descriptions, examples, and "when to choose this" text under each option.
- Split dense sections into substeps where useful, especially Impact and Technical Bias.
- Add notes/evidence fields per section, not just answers.
- Add "unknown / needs follow-up" handling instead of forcing premature certainty.

### 5. Live Risk Profile Redesign

- Turn the right panel into a compact executive risk stack.
- Highlight the highest active risk first.
- Group related scores under Impact, Data Use, Accountability, Bias.
- Add "why this score?" expandable explanations.
- Add matrix previews only when useful, not as persistent clutter.

### 6. Mitigation Planner as Action Plan

- Convert mitigation cards into a plan table plus detail drawer.
- Add status: recommended, accepted, rejected, already in place, not applicable.
- Add owner, due date, priority, evidence, and rationale.
- Add traceability chips showing exactly which answers triggered the mitigation.
- Add a required rationale for rejected high-risk mitigations.

### 7. Review and Export Experience

- Replace raw JSON as the primary review screen.
- Build a leadership-ready report layout with:
  - Project summary.
  - Risk heatmap.
  - Highest concerns.
  - Required mitigations.
  - Open questions.
  - Sign-off block.
- Keep JSON export as a secondary technical option.
- Add print styling and PDF export.

### 8. Data-Program Storytelling

- Add language and visual cues around public-sector data stewardship:
  - Detect and monitor.
  - Investigate and respond.
  - Inform and disseminate.
  - Be response-ready.
- Tie this to CDC Public Health Data Strategy language only where contextually appropriate.
- Avoid turning the app into CDC-branded software unless that is formally approved.

### 9. Accessibility and 508 Discipline

- Audit all color combinations against WCAG 2.1 AA.
- Do not rely on color alone for risk state.
- Improve focus rings and keyboard flow.
- Add semantic headings per section.
- Ensure controls have clear labels and helper text.
- Check chip contrast manually, especially warning and low-risk states.

### 10. Showcase-Level Polish

- Add a designed empty state for each section.
- Add tasteful section-intro illustrations or abstract data-line patterns, not generic AI imagery.
- Add visual rhythm: tighter masthead, stronger whitespace, fewer competing cards.
- Use microcopy that sounds like GovEx: practical, resident-centered, evidence-oriented.
- Add a sample/demo assessment to show the full experience in presentations.

## Suggested Target Screens

### Landing / Resume

Purpose: Establish trust and help users start or resume.

Qualities:

- Heritage Blue masthead.
- White content area.
- Short value proposition: assess algorithm risk, document reasoning, plan mitigations.
- Recent assessments or sample assessment.
- Clear start button.

### Assessment Workspace

Purpose: Focused completion.

Qualities:

- Left phase navigation.
- Main option-card form.
- Right "score logic" panel.
- Inline examples from source docs.
- Section-level save and completion state.

### Risk Dashboard

Purpose: Executive understanding.

Qualities:

- Highest risk callout.
- Risk distribution.
- Heatmap grouped by assessment area.
- Missing evidence and unresolved questions.
- "Go to mitigation plan" primary action.

### Mitigation Plan

Purpose: Move from assessment to action.

Qualities:

- Action-plan table.
- Status and owner tracking.
- Filter by risk area/theme.
- Detail drawer for rationale and evidence.
- Exportable plan.

### Final Report

Purpose: Sign-off and accountability.

Qualities:

- Print-quality layout.
- Plain-language summary.
- Evidence and score traceability.
- Signature/review block.
- JSON/PDF/HTML export options.

## Implementation Sequence

1. Replace theme tokens with JHU/CDC-aligned palette and risk tokens.
2. Refactor layout into masthead, project header, phase nav, main canvas, and insight rail.
3. Redesign form controls into option-card components.
4. Redesign risk profile and mitigation planner.
5. Build leadership report screen.
6. Add accessibility QA and visual regression checks.
7. Add sample assessment data for demos.

## Product Bar

The benchmark is not "nice Material UI." The benchmark is a trusted governance product that a mayor's office, public-health data team, or university partner could use in a live review meeting without needing to explain that it is a prototype.
