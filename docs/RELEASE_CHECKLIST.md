# Public Release Checklist

Use this checklist before making the repository public or announcing it externally.

## Repository URLs

- [x] Replace `YOUR_ORG` in README deploy buttons with the final GitHub organization or user.
- [x] Add the final repository URL to `ATTRIBUTION.md` suggested citation.
- [ ] Confirm GitHub Pages workflow path after repository name is final.

## Attribution and Permission

- [ ] Confirm attribution language for the Ethics & Algorithms Toolkit beta.
- [ ] Confirm whether any Austin Public Health, Johns Hopkins, GovEx, CDC, Harvard DataSmart, Data Community DC, or City and County of San Francisco names may appear in project descriptions.
- [ ] Confirm that no UI language implies official endorsement unless formally approved.
- [ ] Confirm whether partner marks/logos may be used. Until approved, use text attribution only.

## Source Documents

- [ ] Confirm whether files in `source_docs/` can be redistributed.
- [ ] If not approved, remove PDFs and link to https://ethicstoolkit.ai/.
- [ ] Keep `source_docs/README.md` if the folder remains.

## Scoring and Governance

- [ ] Validate scoring matrices against source materials.
- [ ] Validate mitigation recommendation mappings.
- [ ] Validate the derived launch-readiness method or replace it with an approved rule.
- [ ] Document any local policy adaptations.

## Accessibility and QA

- [ ] Complete keyboard-only walkthrough.
- [ ] Confirm visible focus on all controls.
- [ ] Check contrast for chips, buttons, warning surfaces, and disabled states.
- [ ] Print the review report and inspect page breaks.
- [ ] Test desktop, tablet, and mobile layouts.

## Screenshots and Demo Assets

- [ ] Add screenshots to `docs/assets/screenshots/`.
- [ ] Update README screenshot links if filenames change.
- [ ] Confirm sample data is clearly labeled fictional.

## Security and Data Stewardship

- [ ] Confirm public demo warning: do not enter sensitive data.
- [ ] Confirm SECURITY.md contact/process.
- [ ] Confirm local-storage behavior is documented.

## Final Checks

- [ ] `npm test`
- [ ] `npm run build`
- [ ] GitHub Actions CI passes.
- [ ] GitHub Pages deploy workflow passes, if enabled.
- [ ] README quickstart works from a fresh clone.
