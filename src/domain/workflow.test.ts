import { describe, expect, it } from 'vitest';
import { calculateScores, emptyAssessment } from './toolkit';
import {
  getHighestRisk,
  isMitigationActionComplete,
  isReviewReady,
  isSectionComplete,
} from './workflow';

describe('workflow completion rules', () => {
  it('requires all setup fields before setup is complete', () => {
    expect(isSectionComplete('setup', emptyAssessment, calculateScores(emptyAssessment))).toBe(false);
    expect(
      isSectionComplete(
        'setup',
        {
          ...emptyAssessment,
          projectName: 'Model',
          agency: 'Agency',
          description: 'Plain-language description',
          impactedGroups: 'Residents and staff',
        },
        calculateScores(emptyAssessment),
      ),
    ).toBe(true);
  });

  it('requires owner and due date for accepted mitigation actions', () => {
    expect(isMitigationActionComplete({ status: 'accepted', owner: '', dueDate: '', rationale: '' })).toBe(false);
    expect(isMitigationActionComplete({ status: 'accepted', owner: 'Lead', dueDate: '2026-05-01', rationale: '' })).toBe(
      true,
    );
  });

  it('requires full assessment, mitigation readiness, and sign-off before review is complete', () => {
    expect(isReviewReady(emptyAssessment, calculateScores(emptyAssessment))).toBe(false);
  });

  it('does not treat impact scope as the highest active risk by itself', () => {
    const highest = getHighestRisk(
      calculateScores({
        ...emptyAssessment,
        impactScope: 'broad',
      }),
    );

    expect(highest).toBeUndefined();
  });
});
