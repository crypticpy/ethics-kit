# Ethics & Algorithms Toolkit App

A browser-based assessment workspace for applying the [Ethics & Algorithms Toolkit beta](https://ethicstoolkit.ai/) to public-sector algorithm risk review.

This project adapts the toolkit into an interactive, local-first web app for documenting algorithm context, scoring ethical risk, planning mitigations, and producing a review-ready report.

> Project status: prototype / pilot. Scoring and mitigation mappings should be validated against the source toolkit materials before operational use.

## One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/crypticpy/ethics-kit)

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/crypticpy/ethics-kit)

GitHub Pages is also supported through the included workflow in `.github/workflows/pages.yml`.

## Screenshots

Add release screenshots before public announcement:

- `docs/assets/screenshots/setup-workspace.png`
- `docs/assets/screenshots/scoring-workspace.png`
- `docs/assets/screenshots/review-report.png`

See [docs/assets/screenshots/README.md](docs/assets/screenshots/README.md).

## Quickstart

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Run tests:

```bash
npm test
```

## What This App Does

- Captures a plain-language algorithm/project record.
- Guides users through Part 1 assessment sections.
- Calculates risk signals from worksheet-style scoring logic.
- Recommends mitigations from scored risk signals.
- Tracks mitigation status, owners, due dates, and rationale.
- Produces a leadership-style review report with print and JSON export options.
- Stores assessment data locally in the browser.

## Attribution

This app is an adaptation of the [Ethics & Algorithms Toolkit beta](https://ethicstoolkit.ai/), described on the beta site as "A risk management framework for governments (and other people too!)."

The beta site credits collaboration among:

- Center for Government Excellence at Johns Hopkins University
- City and County of San Francisco
- Harvard DataSmart
- Data Community DC

The beta site team listing includes David Anderson, Joy Bonaguro, Miriam McKinney, Andrew Nicklin, and Jane Wiseman. See [ATTRIBUTION.md](ATTRIBUTION.md) and [NOTICE.md](NOTICE.md) for full attribution, suggested citation, licensing notes, and non-endorsement language.

## Licensing

- This app code is released under the MIT License. See [LICENSE](LICENSE).
- The original Ethics & Algorithms Toolkit content is identified on the beta site as Creative Commons Attribution 4.0 International. See [NOTICE.md](NOTICE.md).
- Source PDFs in `source_docs/` should be reviewed before public redistribution. See [source_docs/README.md](source_docs/README.md).

## Important Limitations

This is not legal advice, procurement advice, public-health policy, or a substitute for stakeholder review. The app helps teams structure assessment and mitigation planning, but agencies remain responsible for validating scoring rules, local policy fit, accessibility, privacy, public engagement, and operational readiness.

Some behavior is intentionally marked as derived or prototype-specific:

- Overall launch readiness is derived from the highest completed risk signal.
- Some mitigation mappings are implemented as app logic and should be validated line-by-line with toolkit stewards.
- The demo assessment is fictional and not based on a real Austin Public Health project.

## Documentation

- [Open-source release plan](docs/OPEN_SOURCE_RELEASE_PLAN.md)
- [Scoring notes](docs/SCORING.md)
- [Accessibility plan](docs/ACCESSIBILITY.md)
- [Deployment guide](docs/DEPLOYMENT.md)
- [Attribution](ATTRIBUTION.md)
- [Third-party software](THIRD_PARTY_SOFTWARE.md)
- [Acknowledgments](ACKNOWLEDGMENTS.md)
- [Public release checklist](docs/RELEASE_CHECKLIST.md)
- [Contributing guide](CONTRIBUTING.md)
- [Security policy](SECURITY.md)

## Repository Structure

```text
src/
  components/       Reusable UI components and section layouts
  domain/           Assessment data, scoring, workflow rules, sample data
  theme/            Brand tokens and Material UI theme
source_docs/        Local reference copies, subject to redistribution review
docs/               Public project documentation
```

## Contributing

Contributions are welcome, especially from public-sector data, privacy, accessibility, procurement, public-health, and civic technology practitioners. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## Responsible Use

If you adapt this tool for a government or public-health workflow, document:

- who validated the scoring interpretation,
- which toolkit version or source materials were used,
- how affected communities and operational stakeholders were involved,
- what evidence supports high-risk determinations,
- what mitigation decisions were accepted, rejected, or deferred.
