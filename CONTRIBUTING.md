# Contributing

Thank you for helping improve this public-sector algorithm assessment tool.

## Good Contributions

Useful contributions include:

- scoring interpretation review,
- mitigation mapping review,
- accessibility improvements,
- plain-language copy improvements,
- public-sector workflow feedback,
- tests for domain logic,
- deployment and documentation improvements,
- bug fixes that preserve local-first behavior.

## Development Setup

```bash
npm install
npm run dev
npm test
npm run build
```

## Pull Request Expectations

- Keep scoring changes small and well explained.
- Link scoring changes to source toolkit steps where possible.
- Add or update tests when changing domain behavior.
- Avoid implying official endorsement by partner organizations.
- Keep fictional/demo data clearly labeled as fictional.

## Scoring Changes

Scoring and mitigation logic are the trust layer of this project. A pull request that changes scoring should include:

- source step or worksheet reference,
- before/after behavior,
- rationale for interpretation,
- test coverage,
- any known ambiguity.

## Accessibility

Contributors should target WCAG 2.2 AA. Keyboard access, visible focus, semantic headings, and contrast should be preserved in every UI change.
