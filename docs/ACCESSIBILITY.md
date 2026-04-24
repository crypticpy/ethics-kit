# Accessibility Plan

Target: WCAG 2.2 AA.

## Current Practices

- Material UI components are used for form semantics and keyboard support.
- Risk states use text labels in addition to color.
- Focus states are visible on custom option cards and filled fields.
- Print-specific styles hide app chrome.

## Manual QA Checklist

- Navigate the entire app with keyboard only.
- Confirm the current focus location is always visible.
- Confirm radio and checkbox groups announce labels correctly.
- Confirm required fields and validation messages are understandable.
- Confirm risk chips are not the only way to understand risk state.
- Confirm headings follow a logical order.
- Confirm report print view is readable.

## Color and Contrast

Before public release, audit:

- primary button contrast,
- risk-chip foreground/background pairs,
- disabled button contrast,
- warning/gold callouts,
- selected option surfaces,
- focus-ring visibility.

## Future Automation

Recommended additions:

- Playwright smoke tests.
- Axe accessibility checks in CI.
- Reduced-motion handling if motion is added.
