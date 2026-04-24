import { describe, expect, it } from 'vitest';
import { calculateScores, emptyAssessment, overallReadiness, recommendMitigations } from './toolkit';

const scoreValue = (id: string, answers = emptyAssessment) =>
  calculateScores(answers).find((score) => score.id === id)?.value;

describe('calculateScores', () => {
  it('keeps third-party methodology incomplete until controls are explicitly reviewed', () => {
    expect(scoreValue('third-party-risk')).toBe('incomplete');
    expect(scoreValue('methodology-risk')).toBe('incomplete');
  });

  it('scores reviewed third-party controls from selected control count', () => {
    expect(scoreValue('third-party-risk', { ...emptyAssessment, thirdPartyReviewed: true })).toBe('high');
    expect(
      scoreValue('third-party-risk', {
        ...emptyAssessment,
        thirdPartyReviewed: true,
        thirdPartyControls: ['one', 'two', 'three'],
      }),
    ).toBe('medium');
    expect(
      scoreValue('third-party-risk', {
        ...emptyAssessment,
        thirdPartyReviewed: true,
        thirdPartyControls: ['one', 'two', 'three', 'four', 'five', 'six'],
      }),
    ).toBe('low');
  });

  it('calculates impact risk from scope and direction', () => {
    expect(
      scoreValue('impact-risk', {
        ...emptyAssessment,
        impactScope: 'broad',
        impactDirection: 'negative',
      }),
    ).toBe('extreme');
  });

  it('calculates data-use risk from compatibility and public perception', () => {
    expect(
      scoreValue('data-use-risk', {
        ...emptyAssessment,
        dataConsistency: 'somewhat',
        dataPerception: 'not-supportive',
      }),
    ).toBe('high');
  });

  it('calculates accountability risk from automation and accessibility', () => {
    expect(
      scoreValue('accountability-risk', {
        ...emptyAssessment,
        automation: 'algorithmic',
        explainability: 'hard',
        auditability: 'hard',
      }),
    ).toBe('high');
  });
});

describe('overallReadiness', () => {
  it('derives launch readiness from the highest completed risk score', () => {
    expect(
      overallReadiness(
        calculateScores({
          ...emptyAssessment,
          impactScope: 'broad',
          impactDirection: 'negative',
        }),
      ),
    ).toEqual({ label: 'Escalate Before Launch', value: 'extreme' });
  });
});

describe('recommendMitigations', () => {
  it('recommends delay and governance mitigations for high derived readiness', () => {
    const recommendations = recommendMitigations(
      calculateScores({
        ...emptyAssessment,
        impactScope: 'broad',
        impactDirection: 'negative',
      }),
    );

    expect(recommendations.map((item) => item.id)).toContain(23);
    expect(recommendations.map((item) => item.id)).toContain(3);
  });
});
