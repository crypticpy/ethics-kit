import {
  type AssessmentAnswers,
  type ScoreCard,
  type SectionId,
  recommendMitigations,
  sections,
} from './toolkit';

export const sectionScoreMap: Partial<Record<SectionId, string[]>> = {
  impact: ['impact-risk'],
  'data-use': ['data-use-risk'],
  accountability: ['accountability-risk'],
  'third-party': ['third-party-risk'],
  'historic-bias': ['historic-bias-risk'],
  'technical-bias': ['technical-bias-risk'],
};

export const scoringSections: SectionId[] = [
  'impact',
  'data-use',
  'accountability',
  'third-party',
  'historic-bias',
  'technical-bias',
];

export function getSectionScore(section: SectionId, scores: ScoreCard[]) {
  const scoreIds = sectionScoreMap[section] ?? [];
  return scores.find((score) => scoreIds.includes(score.id));
}

export function getSectionStates(answers: AssessmentAnswers, scores: ScoreCard[]) {
  return Object.fromEntries(
    sections.map((section) => {
      const complete = isSectionComplete(section.id, answers, scores);
      return [section.id, { complete }];
    }),
  ) as Record<SectionId, { complete: boolean }>;
}

export function isSectionComplete(section: SectionId, answers: AssessmentAnswers, scores: ScoreCard[]): boolean {
  const score = getSectionScore(section, scores);

  if (section === 'setup') {
    return Boolean(answers.projectName && answers.agency && answers.description && answers.impactedGroups);
  }
  if (section === 'impact') {
    return Boolean(
      answers.impactTypes.length &&
        answers.impactDegree &&
        answers.impactScale &&
        answers.impactScope &&
        answers.impactDirection &&
        score?.value !== 'incomplete',
    );
  }
  if (section === 'third-party') {
    return answers.thirdPartyReviewed && Boolean(score && score.value !== 'incomplete');
  }
  if (section === 'mitigations') {
    return areMitigationsComplete(scores, answers.mitigationActions);
  }
  if (section === 'review') {
    return isReviewReady(answers, scores);
  }

  return Boolean(score && score.value !== 'incomplete');
}

export function areScoringSectionsComplete(answers: AssessmentAnswers, scores: ScoreCard[]): boolean {
  return scoringSections.every((section) => isSectionComplete(section, answers, scores));
}

export function areMitigationsComplete(
  scores: ScoreCard[],
  actions: AssessmentAnswers['mitigationActions'],
): boolean {
  const recommended = recommendMitigations(scores);
  return recommended.length > 0 && recommended.every((mitigation) => isMitigationActionComplete(actions[String(mitigation.id)]));
}

export function isMitigationActionComplete(action?: AssessmentAnswers['mitigationActions'][string]): boolean {
  if (!action || action.status === 'recommended') return false;

  if (action.status === 'accepted') return Boolean(action.owner && action.dueDate);
  if (action.status === 'in-place') return Boolean(action.rationale);
  if (action.status === 'not-applicable' || action.status === 'rejected') return Boolean(action.rationale);

  return false;
}

export function isReviewReady(answers: AssessmentAnswers, scores: ScoreCard[]): boolean {
  return (
    isSectionComplete('setup', answers, scores) &&
    areScoringSectionsComplete(answers, scores) &&
    areMitigationsComplete(scores, answers.mitigationActions) &&
    Boolean(answers.signOff.programManager && answers.signOff.reviewer && answers.signOff.reviewDate)
  );
}

export function getHighestRisk(scores: ScoreCard[]) {
  const rank: Record<string, number> = {
    'very-low': 1,
    low: 2,
    moderate: 3,
    medium: 3,
    substantial: 4,
    significant: 5,
    high: 6,
    extreme: 7,
    'some-concerns': 3,
    'major-concerns': 6,
  };

  return scores
    .filter((score) => score.id !== 'impact-scope' && rank[score.value])
    .sort((a, b) => rank[b.value] - rank[a.value])[0];
}
