import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { AssessmentAnswers, SectionId } from '../domain/toolkit';
import { impactTypes, thirdPartyControls } from '../domain/toolkit';
import { ChecklistGroup, ChoiceGroup } from './FieldGroups';

type Props = {
  section: SectionId;
  answers: AssessmentAnswers;
  setAnswer: <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => void;
  next: () => void;
};

export function AssessmentSection({ section, answers, setAnswer, next }: Props) {
  if (section === 'setup') {
    return (
      <SectionCard
        kicker="Assessment intake"
        title="Start with a shared plain-language record"
        body="Before scoring risk, capture enough context for reviewers to understand what decision the algorithm influences, who may be affected, and where the data comes from."
        next={next}
      >
        <Stack spacing={2}>
          <TextField
            label="Algorithm or project name"
            value={answers.projectName}
            onChange={(event) => setAnswer('projectName', event.target.value)}
            fullWidth
          />
          <TextField
            label="Agency or team"
            value={answers.agency}
            onChange={(event) => setAnswer('agency', event.target.value)}
            fullWidth
          />
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField
              label="Lifecycle stage"
              placeholder="Idea, procurement, pilot, production, renewal"
              value={answers.lifecycleStage}
              onChange={(event) => setAnswer('lifecycleStage', event.target.value)}
              fullWidth
            />
            <TextField
              label="Build type"
              placeholder="In-house, vendor, adapted third-party, unknown"
              value={answers.buildType}
              onChange={(event) => setAnswer('buildType', event.target.value)}
              fullWidth
            />
          </Stack>
          <TextField
            label="Plain-language description"
            value={answers.description}
            onChange={(event) => setAnswer('description', event.target.value)}
            fullWidth
            multiline
            minRows={4}
          />
          <TextField
            label="Impacted people, places, or things"
            value={answers.impactedGroups}
            onChange={(event) => setAnswer('impactedGroups', event.target.value)}
            fullWidth
            multiline
            minRows={3}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'impact') {
    return (
      <SectionCard
        kicker="Step 1"
        title="Understand and assess impact"
        body="Impact combines who or what is affected, the type of impact, its degree and scale, and whether the overall direction is positive or negative."
        next={next}
      >
        <Stack spacing={3}>
          <ChecklistGroup
            label="Select the types of impact that apply"
            values={answers.impactTypes}
            options={impactTypes}
            onChange={(values) => setAnswer('impactTypes', values)}
          />
          <ChoiceGroup
            label="Rate the degree of impact"
            value={answers.impactDegree}
            onChange={(value) => setAnswer('impactDegree', value as AssessmentAnswers['impactDegree'])}
            options={[
              { value: 'none', label: 'No discernable' },
              { value: 'minor', label: 'Minor' },
              { value: 'moderate', label: 'Moderate' },
              { value: 'major', label: 'Major' },
            ]}
          />
          <ChoiceGroup
            label="Estimate the scale of impact"
            value={answers.impactScale}
            onChange={(value) => setAnswer('impactScale', value as AssessmentAnswers['impactScale'])}
            options={[
              { value: 'small', label: 'Small' },
              { value: 'medium', label: 'Medium' },
              { value: 'large', label: 'Large' },
            ]}
          />
          <ChoiceGroup
            label="Assign scope estimate"
            value={answers.impactScope}
            onChange={(value) => setAnswer('impactScope', value as AssessmentAnswers['impactScope'])}
            options={[
              { value: 'very-narrow', label: 'Very narrow' },
              { value: 'limited', label: 'Limited / narrow' },
              { value: 'substantial', label: 'Substantial' },
              { value: 'broad', label: 'Broad / wide ranging' },
            ]}
          />
          <ChoiceGroup
            label="Estimate the overall direction of impact"
            value={answers.impactDirection}
            onChange={(value) => setAnswer('impactDirection', value as AssessmentAnswers['impactDirection'])}
            options={[
              { value: 'positive', label: 'Positive' },
              { value: 'mostly-positive', label: 'Mostly positive' },
              { value: 'mostly-negative', label: 'Mostly negative' },
              { value: 'negative', label: 'Negative' },
            ]}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'data-use') {
    return (
      <SectionCard
        kicker="Step 2"
        title="Assess appropriate data use risk"
        body="This section asks whether the data should be used for this algorithm, considering compatibility with original collection context and public perception."
        next={next}
      >
        <Stack spacing={3}>
          <ChoiceGroup
            label="Rate consistency and compatibility of use"
            value={answers.dataConsistency}
            onChange={(value) => setAnswer('dataConsistency', value as AssessmentAnswers['dataConsistency'])}
            options={[
              { value: 'yes', label: 'Yes', helper: 'consistent with collection purpose and legal context' },
              { value: 'somewhat', label: 'Somewhat' },
              { value: 'unknown', label: 'Unknown' },
              { value: 'no', label: 'No', helper: 'inconsistent or prohibited' },
            ]}
          />
          <ChoiceGroup
            label="Rate reputation and perception from use"
            value={answers.dataPerception}
            onChange={(value) => setAnswer('dataPerception', value as AssessmentAnswers['dataPerception'])}
            options={[
              { value: 'supportive', label: 'Supportive' },
              { value: 'mixed', label: 'Mixed' },
              { value: 'not-supportive', label: 'Not supportive' },
            ]}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'accountability') {
    return (
      <SectionCard
        kicker="Step 3"
        title="Assess accountability risk"
        body="Accountability depends on how automated the decision is and whether people can explain, audit, review, and modify decisions."
        next={next}
      >
        <Stack spacing={3}>
          <ChoiceGroup
            label="Determine automation score"
            value={answers.automation}
            onChange={(value) => setAnswer('automation', value as AssessmentAnswers['automation'])}
            options={[
              { value: 'human', label: 'Low - human mediated' },
              { value: 'algorithm-mediated', label: 'Medium - algorithm mediated' },
              { value: 'algorithmic', label: 'High - algorithmically determined' },
            ]}
          />
          <ChoiceGroup
            label="Determine explainability score"
            value={answers.explainability}
            onChange={(value) => setAnswer('explainability', value as AssessmentAnswers['explainability'])}
            options={[
              { value: 'easy', label: 'Easy' },
              { value: 'medium', label: 'Medium' },
              { value: 'hard', label: 'Hard / black box' },
            ]}
          />
          <ChoiceGroup
            label="Determine auditability score"
            value={answers.auditability}
            onChange={(value) => setAnswer('auditability', value as AssessmentAnswers['auditability'])}
            options={[
              { value: 'easy', label: 'Easy' },
              { value: 'medium', label: 'Medium' },
              { value: 'hard', label: 'Hard' },
            ]}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'third-party') {
    return (
      <SectionCard
        kicker="Step 4"
        title="Assess third-party methodology risk"
        body="For procured or adapted systems, score the controls available around design, monitoring, and incorporation."
        next={next}
      >
        <ChecklistGroup
          label="Select each control that is true"
          values={answers.thirdPartyControls}
          options={thirdPartyControls}
          onChange={(values) => setAnswer('thirdPartyControls', values)}
        />
      </SectionCard>
    );
  }

  if (section === 'historic-bias') {
    return (
      <SectionCard
        kicker="Step 5"
        title="Assess risk of historic bias"
        body="Historic bias asks whether the data is connected to documented societal strife, discriminatory policy, controversial social topics, or older biased collection contexts."
        next={next}
      >
        <ChoiceGroup
          label="Assign historic bias risk"
          value={answers.historicBias}
          onChange={(value) => setAnswer('historicBias', value as AssessmentAnswers['historicBias'])}
          options={[
            { value: 'low', label: 'Low', helper: 'researched context, recent data, low controversy' },
            { value: 'medium', label: 'Medium', helper: 'some connection to controversial social context' },
            { value: 'high', label: 'High', helper: 'not researched, old data, or strong negative historical context' },
          ]}
        />
      </SectionCard>
    );
  }

  return (
    <SectionCard
      kicker="Step 6"
      title="Assess risk of technical bias"
      body="Technical bias focuses on representativeness, inaccuracy, training-data scope, and methodology risk."
      next={next}
    >
      <Stack spacing={3}>
        <ChoiceGroup
          label="Assess representativeness risk"
          value={answers.representativeness}
          onChange={(value) => setAnswer('representativeness', value as AssessmentAnswers['representativeness'])}
          options={[
            { value: 'low', label: 'Low', helper: 'data represents the population as a whole' },
            { value: 'medium', label: 'Medium', helper: 'some groups over/underrepresented or proxies used' },
            { value: 'high', label: 'High', helper: 'not representative or likely circular/self-fulfilling' },
          ]}
        />
        <ChoiceGroup
          label="Assess inaccuracy risk"
          value={answers.inaccuracy}
          onChange={(value) => setAnswer('inaccuracy', value as AssessmentAnswers['inaccuracy'])}
          options={[
            { value: 'low', label: 'Low', helper: 'structured, validated, consistent collection' },
            { value: 'medium', label: 'Medium', helper: 'some manual input or difficult validation' },
            { value: 'high', label: 'High', helper: 'poor structure, limited validation, inconsistent collection' },
          ]}
        />
        <ChoiceGroup
          label="Actual source of training data"
          value={answers.actualTrainingSource}
          onChange={(value) => setAnswer('actualTrainingSource', value as AssessmentAnswers['actualTrainingSource'])}
          options={[
            { value: 'local', label: 'Local' },
            { value: 'non-local', label: 'Non-local' },
          ]}
        />
        <ChoiceGroup
          label="Desired source of training data"
          value={answers.desiredTrainingSource}
          onChange={(value) => setAnswer('desiredTrainingSource', value as AssessmentAnswers['desiredTrainingSource'])}
          options={[
            { value: 'local', label: 'Local' },
            { value: 'non-local', label: 'Non-local' },
          ]}
        />
      </Stack>
    </SectionCard>
  );
}

function SectionCard({
  kicker,
  title,
  body,
  children,
  next,
}: {
  kicker: string;
  title: string;
  body: string;
  children: React.ReactNode;
  next: () => void;
}) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography color="secondary.main" fontWeight={700} letterSpacing="0.08em" variant="overline">
              {kicker}
            </Typography>
            <Typography variant="h4">{title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {body}
            </Typography>
          </Box>
          <Divider />
          {children}
          <Stack alignItems="flex-end">
            <Button endIcon={<ArrowForwardIcon />} onClick={next} variant="contained">
              Continue
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
