# Scoring Notes

The scoring logic lives in `src/domain/toolkit.ts`.

## Trust Principle

Scoring code should be treated as the app's trust layer. Any change should be small, tested, and tied back to a toolkit step or documented local adaptation.

## Implemented Score Cards

- Impact Scope: Step 1.2.3
- Overall Impact Risk: Step 1.4
- Appropriate Data Use: Step 2.3
- Accessibility: Step 3.2.3
- Accountability: Step 3.3
- Third-Party Methodology: Step 4.2
- Historic Bias: Step 5
- Representativeness & Inaccuracy: Step 6.1.3
- Training Data Scope: Step 6.2.3
- Methodology: Step 6.3
- Technical Bias: Step 6.4

## Derived Behavior

The app derives launch readiness from the highest completed risk score. This is not presented as an official Step 7 scoring method and should be validated before operational use.

## Third-Party Risk

The app intentionally keeps third-party methodology risk incomplete until the user confirms that controls have been reviewed. This prevents an unanswered checklist from appearing as a real high-risk determination.

## Mitigations

Mitigation recommendations are generated from score signals and include traceability text such as `Step 3.3 accountability`. These mappings should be reviewed line by line with toolkit stewards.

## Test Coverage

Run:

```bash
npm test
```

Current tests cover key scoring behavior, derived readiness, mitigation recommendations, and workflow completion rules. Additional matrix tests should be added as the project matures.
