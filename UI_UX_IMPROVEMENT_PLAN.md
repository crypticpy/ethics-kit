# UI/UX Improvement Implementation Plan

## Objective

Elevate the Ethics & Algorithms Toolkit from a functional prototype into a polished showcase-quality assessment workspace aligned with Johns Hopkins University, GovEx, and CDC data-program expectations.

The implementation should preserve the current local-only architecture while improving visual identity, interaction quality, workflow clarity, mitigation planning, and review/export usability.

## Commit Strategy

Use small, meaningful commits:

1. `Add UI/UX redesign plan`
2. `Apply JHU-aligned theme and app shell`
3. `Upgrade assessment forms and section flow`
4. `Redesign risk profile mitigation and review views`
5. `Polish accessibility and verify build`

## Implementation Phases

### Phase 1: Brand Foundation

Files:

- `src/theme/theme.ts`
- `src/components/RiskChip.tsx`
- New shared design tokens if useful.

Tasks:

- Replace current custom civic palette with JHU Heritage Blue `#002D72` as the primary color.
- Add JHU Spirit Blue, Gold, Homewood Green, Sable, and CDC blue/teal accents as named tokens.
- Define risk tokens for incomplete, low, medium, significant, high, and extreme states.
- Reduce generic MUI feel by tuning cards, papers, chips, focus states, form labels, and buttons.
- Preserve `Source Serif 4` and `Work Sans`.

Acceptance criteria:

- The app visually reads as JHU-led rather than generic.
- Risk states are accessible and not dependent on color alone.
- Brand accents are restrained and purposeful.

### Phase 2: App Shell and Navigation

Files:

- `src/App.tsx`
- New layout components if needed.

Tasks:

- Replace the oversized hero with a slim institutional masthead and compact project header.
- Add text-based co-branding: Johns Hopkins University, Bloomberg Center for Government Excellence, City Data Alliance / CDC data-program context.
- Group navigation into phases: Context, Assess, Manage, Review.
- Show section completion and risk state in the navigation.
- Add "next required item" and review-blocker cues.
- Keep desktop left rail and responsive mobile drawer.

Acceptance criteria:

- Users understand where they are, what is complete, and what comes next.
- The first screen feels like an institutional product, not a generic demo.
- The assessment workspace gives more space to the task and less to decorative chrome.

### Phase 3: Assessment Form Experience

Files:

- `src/components/AssessmentSection.tsx`
- `src/components/FieldGroups.tsx`
- `src/domain/toolkit.ts`

Tasks:

- Replace radio-list presentation with option-card controls for key choices.
- Add richer option descriptions and helper text.
- Add evidence/notes fields per section using the existing `answers.notes` record.
- Add concise section summary panels for what the score means.
- Improve dense sections, especially Impact and Technical Bias, with clearer grouping.
- Add "needs follow-up" style guidance through notes rather than forcing hidden assumptions.

Acceptance criteria:

- The form feels intentionally designed and easier to scan.
- Users can document reasoning and evidence alongside scores.
- Long sections have visual grouping and do not feel like a worksheet pasted into a page.

### Phase 4: Risk Profile, Mitigation Planner, and Review

Files:

- `src/App.tsx`
- `src/domain/toolkit.ts`
- New components if useful.

Tasks:

- Redesign the right rail into an executive risk stack.
- Highlight highest active risk and group scores by domain.
- Add traceable "why this score" microcopy.
- Convert mitigation cards into an action-oriented plan with status, owner, due date, and priority placeholders.
- Build a leadership-ready review report as the primary export screen.
- Keep raw JSON as a secondary technical export.

Acceptance criteria:

- The risk profile surfaces what matters first.
- Mitigations read like an implementation plan, not just recommendations.
- Review mode is suitable for a meeting or printout.

### Phase 5: Polish and Verification

Files:

- All touched UI files.
- `DEVELOPMENT_PLAN.md` if priorities need updating.

Tasks:

- Improve responsive behavior.
- Add print-friendly CSS for the review page where feasible.
- Run `npm run build`.
- Commit final code after successful verification.

Acceptance criteria:

- Production build passes.
- Working tree is clean after final commit.
- Remaining limitations are documented.

## Design Decisions

- Use text-based partner identity until official logo usage and lockup rules are confirmed.
- Treat CDC as a contextual data-program influence, not as the dominant brand, unless formal CDC branding is approved.
- Keep Material UI for accessibility and component reliability, but customize enough to avoid the stock MUI look.
- Keep the app local-only for this pass; collaboration, persistence, authentication, and file uploads remain later-phase work.

## Out of Scope for This Pass

- Official logo assets.
- Backend persistence.
- Authentication.
- True PDF rendering pipeline.
- Multi-user collaboration.
- Full visual regression test suite.

## Success Standard

The improved app should be credible in a live GovEx/JHU stakeholder demo: visually polished, easy to navigate, clear about risk reasoning, and mature enough to show how a city or public-health data team would complete and defend an algorithm-risk assessment.
