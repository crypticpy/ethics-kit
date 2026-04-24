export type RiskLevel =
  | 'very-low'
  | 'low'
  | 'moderate'
  | 'medium'
  | 'substantial'
  | 'significant'
  | 'high'
  | 'extreme';

export type SectionId =
  | 'setup'
  | 'impact'
  | 'data-use'
  | 'accountability'
  | 'third-party'
  | 'historic-bias'
  | 'technical-bias'
  | 'mitigations'
  | 'review';

export type ScoreValue =
  | RiskLevel
  | 'very-narrow'
  | 'limited'
  | 'broad'
  | 'accessible'
  | 'some-concerns'
  | 'major-concerns'
  | 'incomplete';

export type AssessmentAnswers = {
  projectName: string;
  agency: string;
  lifecycleStage: string;
  buildType: string;
  description: string;
  impactedGroups: string;
  impactTypes: string[];
  impactDegree: 'none' | 'minor' | 'moderate' | 'major' | '';
  impactScale: 'small' | 'medium' | 'large' | '';
  impactScope: 'very-narrow' | 'limited' | 'substantial' | 'broad' | '';
  impactDirection: 'positive' | 'mostly-positive' | 'mostly-negative' | 'negative' | '';
  dataConsistency: 'yes' | 'somewhat' | 'unknown' | 'no' | '';
  dataPerception: 'supportive' | 'mixed' | 'not-supportive' | '';
  automation: 'human' | 'algorithm-mediated' | 'algorithmic' | '';
  explainability: 'easy' | 'medium' | 'hard' | '';
  auditability: 'easy' | 'medium' | 'hard' | '';
  thirdPartyControls: string[];
  thirdPartyReviewed: boolean;
  historicBias: 'low' | 'medium' | 'high' | '';
  representativeness: 'low' | 'medium' | 'high' | '';
  inaccuracy: 'low' | 'medium' | 'high' | '';
  actualTrainingSource: 'local' | 'non-local' | '';
  desiredTrainingSource: 'local' | 'non-local' | '';
  notes: Record<string, string>;
  signOff: {
    programManager: string;
    reviewer: string;
    reviewDate: string;
  };
  mitigationActions: Record<
    string,
    {
      status: 'recommended' | 'accepted' | 'in-place' | 'not-applicable' | 'rejected';
      owner: string;
      dueDate: string;
      rationale: string;
    }
  >;
};

export type ScoreCard = {
  id: string;
  label: string;
  value: ScoreValue;
  source: string;
};

export type Mitigation = {
  id: number;
  title: string;
  theme: string;
  detail: string;
};

export type MitigationRecommendation = Mitigation & {
  triggeredBy: string[];
};

export const emptyAssessment: AssessmentAnswers = {
  projectName: '',
  agency: '',
  lifecycleStage: '',
  buildType: '',
  description: '',
  impactedGroups: '',
  impactTypes: [],
  impactDegree: '',
  impactScale: '',
  impactScope: '',
  impactDirection: '',
  dataConsistency: '',
  dataPerception: '',
  automation: '',
  explainability: '',
  auditability: '',
  thirdPartyControls: [],
  thirdPartyReviewed: false,
  historicBias: '',
  representativeness: '',
  inaccuracy: '',
  actualTrainingSource: '',
  desiredTrainingSource: '',
  notes: {},
  signOff: {
    programManager: '',
    reviewer: '',
    reviewDate: '',
  },
  mitigationActions: {},
};

export const sections: Array<{ id: SectionId; label: string; eyebrow: string }> = [
  { id: 'setup', label: 'Project Setup', eyebrow: 'Context' },
  { id: 'impact', label: 'Impact', eyebrow: 'Step 1' },
  { id: 'data-use', label: 'Data Use', eyebrow: 'Step 2' },
  { id: 'accountability', label: 'Accountability', eyebrow: 'Step 3' },
  { id: 'third-party', label: 'Third Party', eyebrow: 'Step 4' },
  { id: 'historic-bias', label: 'Historic Bias', eyebrow: 'Step 5' },
  { id: 'technical-bias', label: 'Technical Bias', eyebrow: 'Step 6' },
  { id: 'mitigations', label: 'Mitigations', eyebrow: 'Part 2' },
  { id: 'review', label: 'Review', eyebrow: 'Export' },
];

export const impactTypes = [
  'Access to goods, benefits, or services',
  'Financial',
  'Property or equipment',
  'Reputation',
  'Emotional',
  'Life / safety',
  'Privacy',
  'Liberty / freedom',
  'Rights / intellectual property',
];

export const thirdPartyControls = [
  'Direct ownership or in-house development',
  'Subject matter experts involved in design',
  'Creator assumptions and motives explained',
  'Outcomes discussed with a diverse audience',
  'Decisions periodically reviewed and revised',
  'Can rebuild or retrain when variables change',
  'Regular monitoring confirms intended operation',
  'Piloted against real-world decisions before full deployment',
];

const scoreRank: Record<RiskLevel, number> = {
  'very-low': 0,
  low: 1,
  moderate: 2,
  medium: 2,
  substantial: 3,
  significant: 4,
  high: 5,
  extreme: 6,
};

export const riskLabel = (value: string) =>
  value
    .split('-')
    .map((part) => part[0]?.toUpperCase() + part.slice(1))
    .join(' ');

export function calculateScores(answers: AssessmentAnswers): ScoreCard[] {
  const accessibility = calculateAccessibility(answers);
  const thirdParty = calculateThirdPartyRisk(answers);
  const training = calculateTrainingRisk(answers);
  const methodology = calculateMethodologyRisk(thirdParty, training);
  const repAccuracy = calculateRepresentativenessAccuracy(answers);

  return [
    {
      id: 'impact-scope',
      label: 'Impact Scope',
      value: answers.impactScope || 'incomplete',
      source: 'Step 1.2.3',
    },
    {
      id: 'impact-risk',
      label: 'Overall Impact Risk',
      value: calculateImpactRisk(answers),
      source: 'Step 1.4',
    },
    {
      id: 'data-use-risk',
      label: 'Appropriate Data Use',
      value: calculateDataUseRisk(answers),
      source: 'Step 2.3',
    },
    {
      id: 'accessibility',
      label: 'Accessibility',
      value: accessibility,
      source: 'Step 3.2.3',
    },
    {
      id: 'accountability-risk',
      label: 'Accountability',
      value: calculateAccountabilityRisk(answers, accessibility),
      source: 'Step 3.3',
    },
    {
      id: 'third-party-risk',
      label: 'Third-Party Methodology',
      value: thirdParty,
      source: 'Step 4.2',
    },
    {
      id: 'historic-bias-risk',
      label: 'Historic Bias',
      value: answers.historicBias || 'incomplete',
      source: 'Step 5',
    },
    {
      id: 'representativeness-inaccuracy',
      label: 'Representativeness & Inaccuracy',
      value: repAccuracy,
      source: 'Step 6.1.3',
    },
    {
      id: 'training-risk',
      label: 'Training Data Scope',
      value: training,
      source: 'Step 6.2.3',
    },
    {
      id: 'methodology-risk',
      label: 'Methodology',
      value: methodology,
      source: 'Step 6.3',
    },
    {
      id: 'technical-bias-risk',
      label: 'Technical Bias',
      value: calculateTechnicalBiasRisk(repAccuracy, methodology),
      source: 'Step 6.4',
    },
  ];
}

function calculateImpactRisk(answers: AssessmentAnswers): RiskLevel | 'incomplete' {
  if (!answers.impactScope || !answers.impactDirection) return 'incomplete';

  const matrix = {
    'very-narrow': {
      positive: 'very-low',
      'mostly-positive': 'very-low',
      'mostly-negative': 'low',
      negative: 'moderate',
    },
    limited: {
      positive: 'very-low',
      'mostly-positive': 'low',
      'mostly-negative': 'moderate',
      negative: 'significant',
    },
    substantial: {
      positive: 'low',
      'mostly-positive': 'moderate',
      'mostly-negative': 'significant',
      negative: 'high',
    },
    broad: {
      positive: 'moderate',
      'mostly-positive': 'significant',
      'mostly-negative': 'high',
      negative: 'extreme',
    },
  } as const;

  return matrix[answers.impactScope][answers.impactDirection];
}

function calculateDataUseRisk(answers: AssessmentAnswers): RiskLevel | 'incomplete' {
  if (!answers.dataConsistency || !answers.dataPerception) return 'incomplete';

  const matrix = {
    yes: { supportive: 'low', mixed: 'low', 'not-supportive': 'medium' },
    somewhat: { supportive: 'low', mixed: 'medium', 'not-supportive': 'high' },
    unknown: { supportive: 'medium', mixed: 'medium', 'not-supportive': 'high' },
    no: { supportive: 'medium', mixed: 'high', 'not-supportive': 'high' },
  } as const;

  return matrix[answers.dataConsistency][answers.dataPerception];
}

function calculateAccessibility(
  answers: AssessmentAnswers,
): 'accessible' | 'some-concerns' | 'major-concerns' | 'incomplete' {
  if (!answers.explainability || !answers.auditability) return 'incomplete';

  const matrix = {
    easy: { easy: 'accessible', medium: 'accessible', hard: 'some-concerns' },
    medium: { easy: 'accessible', medium: 'some-concerns', hard: 'major-concerns' },
    hard: { easy: 'some-concerns', medium: 'major-concerns', hard: 'major-concerns' },
  } as const;

  return matrix[answers.auditability][answers.explainability];
}

function calculateAccountabilityRisk(
  answers: AssessmentAnswers,
  accessibility: ReturnType<typeof calculateAccessibility>,
): RiskLevel | 'incomplete' {
  if (!answers.automation || accessibility === 'incomplete') return 'incomplete';

  const matrix = {
    accessible: { human: 'low', 'algorithm-mediated': 'low', algorithmic: 'medium' },
    'some-concerns': { human: 'low', 'algorithm-mediated': 'medium', algorithmic: 'high' },
    'major-concerns': { human: 'medium', 'algorithm-mediated': 'high', algorithmic: 'high' },
  } as const;

  return matrix[accessibility][answers.automation];
}

function calculateThirdPartyRisk(answers: AssessmentAnswers): RiskLevel | 'incomplete' {
  if (!answers.thirdPartyReviewed) return 'incomplete';

  const points = answers.thirdPartyControls.length;
  if (points >= 6) return 'low';
  if (points >= 3) return 'medium';
  return 'high';
}

function calculateRepresentativenessAccuracy(answers: AssessmentAnswers): RiskLevel | 'incomplete' {
  if (!answers.representativeness || !answers.inaccuracy) return 'incomplete';

  const matrix = {
    low: { low: 'low', medium: 'low', high: 'medium' },
    medium: { low: 'low', medium: 'medium', high: 'high' },
    high: { low: 'medium', medium: 'high', high: 'high' },
  } as const;

  return matrix[answers.inaccuracy][answers.representativeness];
}

function calculateTrainingRisk(answers: AssessmentAnswers): RiskLevel | 'incomplete' {
  if (!answers.actualTrainingSource || !answers.desiredTrainingSource) return 'incomplete';
  return answers.actualTrainingSource === answers.desiredTrainingSource ? 'low' : 'high';
}

function calculateMethodologyRisk(
  thirdParty: RiskLevel | 'incomplete',
  training: RiskLevel | 'incomplete',
): RiskLevel | 'incomplete' {
  if (thirdParty === 'incomplete' || training === 'incomplete') return 'incomplete';

  const matrix = {
    low: { low: 'low', high: 'medium' },
    medium: { low: 'low', high: 'high' },
    high: { low: 'medium', high: 'high' },
  } as const;

  return matrix[thirdParty as 'low' | 'medium' | 'high'][training as 'low' | 'high'];
}

function calculateTechnicalBiasRisk(
  repAccuracy: RiskLevel | 'incomplete',
  methodology: RiskLevel | 'incomplete',
): RiskLevel | 'incomplete' {
  if (repAccuracy === 'incomplete' || methodology === 'incomplete') return 'incomplete';

  const matrix = {
    low: { low: 'low', medium: 'low', high: 'medium' },
    medium: { low: 'low', medium: 'medium', high: 'high' },
    high: { low: 'medium', medium: 'high', high: 'high' },
  } as const;

  return matrix[repAccuracy as 'low' | 'medium' | 'high'][methodology as 'low' | 'medium' | 'high'];
}

export function overallReadiness(scores: ScoreCard[]) {
  const risks = scores
    .map((score) => score.value)
    .filter((value): value is RiskLevel => value in scoreRank);

  if (!risks.length) return { label: 'Not Started', value: 'incomplete' as const };
  const highest = risks.reduce((max, risk) => (scoreRank[risk] > scoreRank[max] ? risk : max));
  if (highest === 'extreme' || highest === 'high') return { label: 'Escalate Before Launch', value: highest };
  if (highest === 'significant' || highest === 'substantial') return { label: 'Mitigation Required', value: highest };
  return { label: 'Review Mitigations', value: highest };
}

export const mitigations: Mitigation[] = [
  {
    id: 1,
    title: 'Engage impacted communities',
    theme: 'Community governance',
    detail: 'Use people-centered, partnerships-driven, power-aware engagement with impacted communities.',
  },
  {
    id: 2,
    title: 'Use public performance monitoring',
    theme: 'Transparency',
    detail: 'Publish focused, appropriate, balanced, robust, integrated, and cost-effective performance information.',
  },
  {
    id: 3,
    title: 'Create an IRB or equivalent review board',
    theme: 'Governance',
    detail: 'Use a committee with authority to review and approve implementation before launch.',
  },
  {
    id: 4,
    title: 'Create a public advisory group',
    theme: 'Governance',
    detail: 'Include key stakeholders and public representatives in decision-making for the program.',
  },
  {
    id: 5,
    title: 'Open public dialogue on new data uses',
    theme: 'Transparency',
    detail: 'Use surveys, memos, town halls, open data publication, or public repositories to explain new data uses.',
  },
  {
    id: 6,
    title: 'Replace inappropriate data sources',
    theme: 'Data quality',
    detail: 'Do not start with harmful data. Inventory, research, collect, or create more appropriate sources.',
  },
  {
    id: 7,
    title: 'Automate performance testing',
    theme: 'Monitoring',
    detail: 'Integrate systematic checks such as confusion matrices or stop conditions into the algorithm lifecycle.',
  },
  {
    id: 8,
    title: 'Ensure human adjudication',
    theme: 'Human oversight',
    detail: 'Provide a process for human discernment and route adjudication outcomes into tuning where appropriate.',
  },
  {
    id: 9,
    title: 'Require human intervention before decisions',
    theme: 'Human oversight',
    detail: 'Require a person to intervene before executing each algorithmic decision.',
  },
  {
    id: 10,
    title: 'Capture inputs and machine state',
    theme: 'Auditability',
    detail: 'Preserve relevant inputs and machine states for each decision.',
  },
  {
    id: 11,
    title: 'Periodically evaluate human-intervened decisions',
    theme: 'Monitoring',
    detail: 'Review intervened decisions to control for unintended rater bias and report findings.',
  },
  {
    id: 12,
    title: 'Transfer liability risk to contractor',
    theme: 'Procurement',
    detail: 'Use contract terms to allocate vendor responsibility for methodology risk.',
  },
  {
    id: 13,
    title: 'Implement independent monitoring',
    theme: 'Monitoring',
    detail: 'Add internal or independent third-party review of algorithm methodology and operation.',
  },
  {
    id: 14,
    title: 'Include contractor incentives',
    theme: 'Procurement',
    detail: 'Tie vendor incentives to desired public outcomes and safeguards.',
  },
  {
    id: 15,
    title: 'Tune to minimize missing-data bias',
    theme: 'Data quality',
    detail: 'Systematically account for missing data and compensate where appropriate.',
  },
  {
    id: 16,
    title: 'Run a data management improvement project',
    theme: 'Data governance',
    detail: 'Improve governance, inventory, publication, standards, quality testing, retention, privacy, and staffing.',
  },
  {
    id: 17,
    title: 'Recruit algorithmic auditors',
    theme: 'Auditability',
    detail: 'Use qualified auditors to examine variables, factors, covariates, and recurring system behavior.',
  },
  {
    id: 18,
    title: 'Define and monitor bias measures',
    theme: 'Monitoring',
    detail: 'Define clear bias measures and monitor over time to ensure they do not increase.',
  },
  {
    id: 19,
    title: 'Compare pre-existing and predicted bias',
    theme: 'Bias review',
    detail: 'Assess whether implementation would increase or reduce existing bias.',
  },
  {
    id: 20,
    title: 'Require program-manager sign-off',
    theme: 'Governance',
    detail: 'Ensure managers understand and can explain the risk profile before implementation.',
  },
  {
    id: 21,
    title: 'Notify users and impacted individuals',
    theme: 'Transparency',
    detail: 'Make system users and impacted individuals aware when decisions are automated.',
  },
  {
    id: 22,
    title: 'Compare multiple algorithms',
    theme: 'Validation',
    detail: 'Apply multiple algorithms to the same decision and favor outcomes aligned with program goals.',
  },
  {
    id: 23,
    title: 'Delay implementation',
    theme: 'Launch control',
    detail: 'Pause launch until risks are reduced or benefits significantly outweigh dangers.',
  },
];

export function recommendMitigations(scores: ScoreCard[]): MitigationRecommendation[] {
  const triggered = new Map<number, Set<string>>();
  const add = (id: number, source: string) => {
    if (!triggered.has(id)) triggered.set(id, new Set());
    triggered.get(id)?.add(source);
  };

  const get = (id: string) => scores.find((score) => score.id === id)?.value;

  const scope = get('impact-scope');
  if (scope === 'very-narrow' || scope === 'limited') add(1, 'Step 1.3 scope estimate');
  if (scope === 'substantial') add(2, 'Step 1.3 scope estimate');
  if (scope === 'broad') {
    add(3, 'Step 1.3 scope estimate');
    add(4, 'Step 1.3 scope estimate');
  }

  const impact = get('impact-risk');
  if (impact === 'very-low' || impact === 'low' || impact === 'moderate') add(1, 'Step 1.4 impact risk');
  if (impact === 'significant') add(2, 'Step 1.4 impact risk');
  if (impact === 'high' || impact === 'extreme') {
    add(3, 'Step 1.4 impact risk');
    add(4, 'Step 1.4 impact risk');
  }

  const dataUse = get('data-use-risk');
  if (dataUse === 'low' || dataUse === 'medium') add(5, 'Step 2.3 appropriate data use');
  if (dataUse === 'high') add(6, 'Step 2.3 appropriate data use');

  const accountability = get('accountability-risk');
  if (accountability === 'low' || accountability === 'medium') {
    add(7, 'Step 3.3 accountability');
    add(8, 'Step 3.3 accountability');
    add(9, 'Step 3.3 accountability');
  }
  if (accountability === 'high') {
    add(8, 'Step 3.3 accountability');
    add(10, 'Step 3.3 accountability');
    add(11, 'Step 3.3 accountability');
  }

  const thirdParty = get('third-party-risk');
  if (thirdParty === 'low' || thirdParty === 'medium') {
    add(12, 'Step 4.2 third party');
    add(13, 'Step 4.2 third party');
  }
  if (thirdParty === 'high') add(14, 'Step 4.2 third party');

  const historic = get('historic-bias-risk');
  if (historic === 'low' || historic === 'medium') add(15, 'Step 5 historic bias');
  if (historic === 'high') {
    add(6, 'Step 5 historic bias');
    add(16, 'Step 5 historic bias');
  }

  const repAccuracy = get('representativeness-inaccuracy');
  if (repAccuracy === 'high') {
    add(16, 'Step 6.1.3 bias and inaccuracy');
    add(6, 'Step 6.1.3 bias and inaccuracy');
  }

  const training = get('training-risk');
  if (training === 'high') add(6, 'Step 6.2.3 training data');

  const methodology = get('methodology-risk');
  if (methodology === 'high') add(17, 'Step 6.3 improper methodology');

  const technicalBias = get('technical-bias-risk');
  if (technicalBias === 'low' || technicalBias === 'medium') add(18, 'Step 6.4 overall bias');
  if (technicalBias === 'high') add(19, 'Step 6.4 overall bias');

  const readiness = overallReadiness(scores).value;
  if (readiness === 'low') add(20, 'Derived overall readiness');
  if (readiness === 'medium' || readiness === 'substantial' || readiness === 'significant') {
    add(21, 'Derived overall readiness');
    add(22, 'Derived overall readiness');
  }
  if (readiness === 'high' || readiness === 'extreme') {
    add(23, 'Derived overall readiness');
    add(3, 'Derived overall readiness');
    add(11, 'Derived overall readiness');
  }

  return [...triggered.entries()]
    .map(([id, sources]) => {
      const mitigation = mitigations.find((item) => item.id === id);
      if (!mitigation) throw new Error(`Unknown mitigation ${id}`);
      return { ...mitigation, triggeredBy: [...sources] };
    })
    .sort((a, b) => a.id - b.id);
}
