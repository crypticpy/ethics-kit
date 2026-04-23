import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import type { AssessmentAnswers, SectionId } from '../domain/toolkit';
import { impactTypes, thirdPartyControls } from '../domain/toolkit';
import { brand } from '../theme/tokens';
import { ChecklistGroup, ChoiceGroup } from './FieldGroups';

type Props = {
  section: SectionId;
  answers: AssessmentAnswers;
  setAnswer: <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => void;
  next: () => void;
};

export function AssessmentSection({ section, answers, setAnswer, next }: Props) {
  const setSectionNote = (value: string) => {
    setAnswer('notes', { ...answers.notes, [section]: value });
  };

  if (section === 'setup') {
    return (
      <SectionCard
        body="Capture enough context for reviewers to understand the decision, affected residents, and data sources before assigning risk."
        kicker="Assessment intake"
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onNoteChange={setSectionNote}
        title="Start with a shared plain-language record"
      >
        <Stack spacing={2.5}>
          <TextField
            fullWidth
            label="Algorithm or project name"
            onChange={(event) => setAnswer('projectName', event.target.value)}
            value={answers.projectName}
          />
          <TextField
            fullWidth
            label="Agency or team"
            onChange={(event) => setAnswer('agency', event.target.value)}
            value={answers.agency}
          />
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField
              fullWidth
              label="Lifecycle stage"
              onChange={(event) => setAnswer('lifecycleStage', event.target.value)}
              placeholder="Idea, procurement, pilot, production, renewal"
              value={answers.lifecycleStage}
            />
            <TextField
              fullWidth
              label="Build type"
              onChange={(event) => setAnswer('buildType', event.target.value)}
              placeholder="In-house, vendor, adapted third-party, unknown"
              value={answers.buildType}
            />
          </Stack>
          <TextField
            fullWidth
            label="Plain-language description"
            minRows={4}
            multiline
            onChange={(event) => setAnswer('description', event.target.value)}
            value={answers.description}
          />
          <TextField
            fullWidth
            label="Impacted people, places, or things"
            minRows={3}
            multiline
            onChange={(event) => setAnswer('impactedGroups', event.target.value)}
            value={answers.impactedGroups}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'impact') {
    return (
      <SectionCard
        body="Impact combines who or what is affected, the type of impact, its degree and scale, and whether the overall direction is positive or negative."
        kicker="Step 1"
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onNoteChange={setSectionNote}
        title="Understand and assess impact"
      >
        <Stack spacing={3}>
          <Subsection title="Impact type" eyebrow="Step 1.1">
            <ChecklistGroup
              label="Select the types of impact that apply"
              onChange={(values) => setAnswer('impactTypes', values)}
              options={impactTypes}
              values={answers.impactTypes}
            />
          </Subsection>
          <Subsection title="Impact scope" eyebrow="Step 1.2">
            <Stack spacing={3}>
              <ChoiceGroup
                label="Rate the degree of impact"
                onChange={(value) => setAnswer('impactDegree', value as AssessmentAnswers['impactDegree'])}
                options={[
                  { value: 'none', label: 'No discernable', helper: 'No meaningful effect is expected.' },
                  { value: 'minor', label: 'Minor', helper: 'Effects are limited and reversible.' },
                  { value: 'moderate', label: 'Moderate', helper: 'Effects matter but are not severe.' },
                  {
                    value: 'major',
                    label: 'Major',
                    helper: 'Effects may materially alter services, safety, liberty, or rights.',
                  },
                ]}
                value={answers.impactDegree}
              />
              <ChoiceGroup
                label="Estimate the scale of impact"
                onChange={(value) => setAnswer('impactScale', value as AssessmentAnswers['impactScale'])}
                options={[
                  { value: 'small', label: 'Small', helper: 'Limited people, places, or things affected.' },
                  { value: 'medium', label: 'Medium', helper: 'Meaningful but bounded scale.' },
                  { value: 'large', label: 'Large', helper: 'Broad population, geography, or operational footprint.' },
                ]}
                value={answers.impactScale}
              />
              <ChoiceGroup
                label="Assign scope estimate"
                onChange={(value) => setAnswer('impactScope', value as AssessmentAnswers['impactScope'])}
                options={[
                  { value: 'very-narrow', label: 'Very narrow', helper: 'A small and clearly bounded impact context.' },
                  { value: 'limited', label: 'Limited / narrow', helper: 'Narrow but not trivial.' },
                  {
                    value: 'substantial',
                    label: 'Substantial',
                    helper: 'Meaningful scope that requires mitigation planning.',
                  },
                  {
                    value: 'broad',
                    label: 'Broad / wide ranging',
                    helper: 'Wide impact across groups, services, or geographies.',
                  },
                ]}
                value={answers.impactScope}
              />
            </Stack>
          </Subsection>
          <Subsection title="Direction" eyebrow="Step 1.3">
            <ChoiceGroup
              label="Estimate the overall direction of impact"
              onChange={(value) => setAnswer('impactDirection', value as AssessmentAnswers['impactDirection'])}
              options={[
                { value: 'positive', label: 'Positive', helper: 'Expected benefits clearly outweigh burdens.' },
                { value: 'mostly-positive', label: 'Mostly positive', helper: 'Benefits dominate, but some burdens exist.' },
                {
                  value: 'mostly-negative',
                  label: 'Mostly negative',
                  helper: 'Burdens dominate, even if some benefits exist.',
                },
                { value: 'negative', label: 'Negative', helper: 'Expected harm or burden is the dominant effect.' },
              ]}
              value={answers.impactDirection}
            />
          </Subsection>
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'data-use') {
    return (
      <SectionCard
        body="Evaluate whether the data should be used for this algorithm, considering original collection context and public perception."
        kicker="Step 2"
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onNoteChange={setSectionNote}
        title="Assess appropriate data use risk"
      >
        <Stack spacing={3}>
          <ChoiceGroup
            label="Rate consistency and compatibility of use"
            onChange={(value) => setAnswer('dataConsistency', value as AssessmentAnswers['dataConsistency'])}
            options={[
              { value: 'yes', label: 'Yes', helper: 'Consistent with collection purpose, context, laws, and regulations.' },
              { value: 'somewhat', label: 'Somewhat', helper: 'Partially aligned, but context or consent concerns remain.' },
              { value: 'unknown', label: 'Unknown', helper: 'Collection purpose or context is not yet clear.' },
              { value: 'no', label: 'No', helper: 'Inconsistent with, or prohibited by, the original collection context.' },
            ]}
            value={answers.dataConsistency}
          />
          <ChoiceGroup
            label="Rate reputation and perception from use"
            onChange={(value) => setAnswer('dataPerception', value as AssessmentAnswers['dataPerception'])}
            options={[
              { value: 'supportive', label: 'Supportive', helper: 'Most people would likely agree with this use.' },
              { value: 'mixed', label: 'Mixed', helper: 'Several groups would likely raise concern.' },
              { value: 'not-supportive', label: 'Not supportive', helper: 'Most people would likely object.' },
            ]}
            value={answers.dataPerception}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'accountability') {
    return (
      <SectionCard
        body="Accountability depends on automation, explainability, auditability, and whether people can challenge or modify decisions."
        kicker="Step 3"
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onNoteChange={setSectionNote}
        title="Assess accountability risk"
      >
        <Stack spacing={3}>
          <ChoiceGroup
            label="Determine automation score"
            onChange={(value) => setAnswer('automation', value as AssessmentAnswers['automation'])}
            options={[
              { value: 'human', label: 'Low - human mediated', helper: 'The algorithm informs people, but humans decide.' },
              {
                value: 'algorithm-mediated',
                label: 'Medium - algorithm mediated',
                helper: 'The algorithm structures or strongly recommends action.',
              },
              {
                value: 'algorithmic',
                label: 'High - algorithmically determined',
                helper: 'The algorithm acts or decides without human intervention.',
              },
            ]}
            value={answers.automation}
          />
          <ChoiceGroup
            label="Determine explainability score"
            onChange={(value) => setAnswer('explainability', value as AssessmentAnswers['explainability'])}
            options={[
              { value: 'easy', label: 'Easy', helper: 'A layperson can understand the basic logic.' },
              { value: 'medium', label: 'Medium', helper: 'Explainable with careful statistical or technical context.' },
              {
                value: 'hard',
                label: 'Hard / black box',
                helper: 'Difficult or impossible to explain even to sophisticated users.',
              },
            ]}
            value={answers.explainability}
          />
          <ChoiceGroup
            label="Determine auditability score"
            onChange={(value) => setAnswer('auditability', value as AssessmentAnswers['auditability'])}
            options={[
              { value: 'easy', label: 'Easy', helper: 'The team can access and review inputs, outputs, and logic.' },
              { value: 'medium', label: 'Medium', helper: 'Access is possible but audit design is unresolved.' },
              { value: 'hard', label: 'Hard', helper: 'No feasible access or method for audit and review.' },
            ]}
            value={answers.auditability}
          />
        </Stack>
      </SectionCard>
    );
  }

  if (section === 'third-party') {
    return (
      <SectionCard
        body="For procured or adapted systems, score the controls available around design, monitoring, and incorporation."
        kicker="Step 4"
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onNoteChange={setSectionNote}
        title="Assess third-party methodology risk"
      >
        <ChecklistGroup
          label="Select each control that is true"
          onChange={(values) => setAnswer('thirdPartyControls', values)}
          options={thirdPartyControls}
          values={answers.thirdPartyControls}
        />
      </SectionCard>
    );
  }

  if (section === 'historic-bias') {
    return (
      <SectionCard
        body="Historic bias asks whether data is connected to societal strife, discriminatory policy, controversial topics, or older biased collection contexts."
        kicker="Step 5"
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onNoteChange={setSectionNote}
        title="Assess risk of historic bias"
      >
        <ChoiceGroup
          label="Assign historic bias risk"
          onChange={(value) => setAnswer('historicBias', value as AssessmentAnswers['historicBias'])}
          options={[
            { value: 'low', label: 'Low', helper: 'Researched context, recent data, low controversy.' },
            { value: 'medium', label: 'Medium', helper: 'Some connection to controversial social context.' },
            { value: 'high', label: 'High', helper: 'Not researched, old data, or strong negative historical context.' },
          ]}
          value={answers.historicBias}
        />
      </SectionCard>
    );
  }

  return (
    <SectionCard
      body="Technical bias focuses on representativeness, inaccuracy, training-data scope, and methodology risk."
      kicker="Step 6"
      next={next}
      noteValue={answers.notes[section] ?? ''}
      onNoteChange={setSectionNote}
      title="Assess risk of technical bias"
    >
      <Stack spacing={3}>
        <Subsection eyebrow="Step 6.1" title="Sample and quality">
          <Stack spacing={3}>
            <ChoiceGroup
              label="Assess representativeness risk"
              onChange={(value) => setAnswer('representativeness', value as AssessmentAnswers['representativeness'])}
              options={[
                { value: 'low', label: 'Low', helper: 'Data represents the population as a whole.' },
                { value: 'medium', label: 'Medium', helper: 'Some groups are over/underrepresented or proxies are used.' },
                { value: 'high', label: 'High', helper: 'Not representative or likely circular/self-fulfilling.' },
              ]}
              value={answers.representativeness}
            />
            <ChoiceGroup
              label="Assess inaccuracy risk"
              onChange={(value) => setAnswer('inaccuracy', value as AssessmentAnswers['inaccuracy'])}
              options={[
                { value: 'low', label: 'Low', helper: 'Structured, validated, consistent collection.' },
                { value: 'medium', label: 'Medium', helper: 'Some manual input or difficult validation.' },
                { value: 'high', label: 'High', helper: 'Poor structure, limited validation, inconsistent collection.' },
              ]}
              value={answers.inaccuracy}
            />
          </Stack>
        </Subsection>
        <Subsection eyebrow="Step 6.2" title="Training data context">
          <Stack spacing={3}>
            <ChoiceGroup
              label="Actual source of training data"
              onChange={(value) => setAnswer('actualTrainingSource', value as AssessmentAnswers['actualTrainingSource'])}
              options={[
                { value: 'local', label: 'Local', helper: 'Trained or tuned with local data from this jurisdiction/context.' },
                { value: 'non-local', label: 'Non-local', helper: 'Borrowed, vendor, national, or otherwise non-local data.' },
              ]}
              value={answers.actualTrainingSource}
            />
            <ChoiceGroup
              label="Desired source of training data"
              onChange={(value) => setAnswer('desiredTrainingSource', value as AssessmentAnswers['desiredTrainingSource'])}
              options={[
                { value: 'local', label: 'Local', helper: 'Local conditions are important and should not be extrapolated.' },
                { value: 'non-local', label: 'Non-local', helper: 'A broader data context is acceptable or beneficial.' },
              ]}
              value={answers.desiredTrainingSource}
            />
          </Stack>
        </Subsection>
      </Stack>
    </SectionCard>
  );
}

function Subsection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{
        bgcolor: alpha(brand.jhu.spiritBlue, 0.06),
        borderColor: brand.neutral.line,
        p: { xs: 2, md: 2.5 },
      }}
    >
      <Stack spacing={2}>
        <Box>
          <Typography color="primary.main" fontWeight={900} variant="caption">
            {eyebrow}
          </Typography>
          <Typography fontWeight={900}>{title}</Typography>
        </Box>
        {children}
      </Stack>
    </Paper>
  );
}

function SectionCard({
  kicker,
  title,
  body,
  children,
  next,
  noteValue,
  onNoteChange,
}: {
  kicker: string;
  title: string;
  body: string;
  children: React.ReactNode;
  next: () => void;
  noteValue: string;
  onNoteChange: (value: string) => void;
}) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography color="secondary.main" fontWeight={900} letterSpacing="0.08em" variant="overline">
              {kicker}
            </Typography>
            <Typography variant="h4">{title}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              {body}
            </Typography>
          </Box>
          <Divider />
          {children}
          <TextField
            fullWidth
            helperText="Capture assumptions, source links, reviewer concerns, or items that need validation before sign-off."
            label="Evidence, rationale, or follow-up needed"
            minRows={3}
            multiline
            onChange={(event) => onNoteChange(event.target.value)}
            value={noteValue}
          />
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
