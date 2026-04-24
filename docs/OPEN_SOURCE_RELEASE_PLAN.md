# Open-Source Release Plan

This plan prepares the app for a public release as an adaptation of the Ethics & Algorithms Toolkit beta materials. The goal is to make the project easy to clone, deploy, audit, and responsibly adapt.

## Phase 1: Repository Hygiene

Status: in progress.

- Add public README with purpose, quickstart, deployment, limitations, and attribution.
- Add MIT code license.
- Add NOTICE with original toolkit attribution and license context.
- Add CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, CHANGELOG, and issue/PR templates.
- Add source document redistribution warning.
- Add one-click deploy links for Vercel and Netlify.
- Add GitHub Pages workflow.

## Phase 2: Architecture Cleanup

Status: in progress.

- Move fictional sample data out of `App.tsx` into `src/domain/sampleAssessment.ts`.
- Move section completion and workflow logic into `src/domain/workflow.ts`.
- Keep scoring functions pure in `src/domain/toolkit.ts`.
- Future: split `App.tsx` and `AssessmentSection.tsx` into smaller layout and section modules.

## Phase 3: Test the Trust Layer

Status: in progress.

- Add Vitest.
- Add unit tests for scoring matrices.
- Add tests for third-party reviewed/unreviewed behavior.
- Add tests for mitigation and review readiness rules.
- Future: add React Testing Library tests for major flows.
- Future: add Playwright smoke tests for load sample, navigate, review, print/export.

## Phase 4: Accessibility and QA

Status: documented.

- Document WCAG 2.2 AA target.
- Add keyboard QA checklist.
- Add color/contrast review checklist.
- Add screen-reader structure checklist.
- Future: run automated accessibility checks and manual assistive-tech review.

## Phase 5: Public Release Packaging

Status: in progress.

- Add GitHub Actions CI.
- Add GitHub Pages deployment workflow.
- Add issue templates for bugs, accessibility, scoring interpretation, and feature requests.
- Add pull request template.
- Add release notes and a changelog.
- Future: publish screenshots and demo GIFs after final visual QA.

## Release Gate

Before announcing this publicly:

- Replace placeholder repository URLs in README deploy buttons and attribution citation.
- Confirm whether `source_docs/` PDFs can be redistributed.
- Confirm attribution wording with project partners if this is presented as an Austin Public Health / Johns Hopkins collaboration.
- Add release screenshots in `docs/assets/screenshots/`.
- Validate scoring and mitigation mappings with toolkit stewards.
- Confirm branding and logo usage permissions.
- Run accessibility QA.
- Run `npm run build` and `npm test` in CI.
