import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { useRef, useState, type RefObject } from 'react';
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
  const projectNameRef = useRef<HTMLInputElement>(null);
  const agencyRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLInputElement>(null);
  const impactedRef = useRef<HTMLInputElement>(null);
  const [attemptedContinue, setAttemptedContinue] = useState(false);

  if (section === 'setup') {
    const missingSetupFields = [
      answers.projectName ? null : { label: 'project name', ref: projectNameRef },
      answers.agency ? null : { label: 'agency or team', ref: agencyRef },
      answers.description ? null : { label: 'plain-language description', ref: descriptionRef },
      answers.impactedGroups ? null : { label: 'impacted people, places, or things', ref: impactedRef },
    ].filter((field): field is { label: string; ref: RefObject<HTMLInputElement | null> } => Boolean(field));

    return (
      <SetupSection
        answers={answers}
        attemptedContinue={attemptedContinue}
        footerNotice={
          missingSetupFields.length
            ? `${missingSetupFields.length} required ${missingSetupFields.length === 1 ? 'field remains' : 'fields remain'} before continuing: ${missingSetupFields.map((field) => field.label).join(', ')}.`
            : undefined
        }
        missingCount={missingSetupFields.length}
        next={next}
        noteValue={answers.notes[section] ?? ''}
        onBlockedContinue={() => {
          setAttemptedContinue(true);
          missingSetupFields[0]?.ref.current?.focus();
        }}
        onNoteChange={setSectionNote}
        refs={{
          agency: agencyRef,
          description: descriptionRef,
          impactedGroups: impactedRef,
          projectName: projectNameRef,
        }}
        setAnswer={setAnswer}
      />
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
        <Stack spacing={2}>
          <ChecklistGroup
            label="Select each control that is true"
            onChange={(values) => {
              setAnswer('thirdPartyControls', values);
              if (values.length) setAnswer('thirdPartyReviewed', true);
            }}
            options={thirdPartyControls}
            values={answers.thirdPartyControls}
          />
          <Paper
            variant="outlined"
            sx={{
              bgcolor: alpha(brand.jhu.gold, 0.1),
              borderColor: alpha(brand.jhu.gold, 0.42),
              p: 1.5,
            }}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={answers.thirdPartyReviewed}
                  onChange={(event) => setAnswer('thirdPartyReviewed', event.target.checked)}
                />
              }
              label={
                <Box>
                  <Typography fontWeight={800}>I reviewed the controls above</Typography>
                  <Typography color="text.secondary" variant="body2">
                    Check this even when none of the controls are true, so the high-risk result reflects a reviewed answer
                    rather than an unanswered section.
                  </Typography>
                </Box>
              }
              sx={{ alignItems: 'flex-start', m: 0 }}
            />
          </Paper>
        </Stack>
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

function SetupSection({
  answers,
  attemptedContinue,
  footerNotice,
  missingCount,
  next,
  noteValue,
  onBlockedContinue,
  onNoteChange,
  refs,
  setAnswer,
}: {
  answers: AssessmentAnswers;
  attemptedContinue: boolean;
  footerNotice?: string;
  missingCount: number;
  next: () => void;
  noteValue: string;
  onBlockedContinue: () => void;
  onNoteChange: (value: string) => void;
  refs: {
    agency: RefObject<HTMLInputElement | null>;
    description: RefObject<HTMLInputElement | null>;
    impactedGroups: RefObject<HTMLInputElement | null>;
    projectName: RefObject<HTMLInputElement | null>;
  };
  setAnswer: <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => void;
}) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
        <Stack spacing={2.5}>
          <Box>
            <Typography color="secondary.main" fontWeight={900} letterSpacing={0} variant="overline">
              Assessment intake
            </Typography>
            <Typography
              sx={{
                fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
                fontWeight: 900,
              }}
              variant="h5"
            >
              Start with a shared plain-language record
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.75 }}>
              Capture enough context for reviewers to understand the decision, affected residents, and data sources
              before assigning risk.
            </Typography>
          </Box>
          <Divider />
          <Grid container spacing={2.25}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Stack spacing={1.85}>
                <AssessmentField
                  error={attemptedContinue && !answers.projectName}
                  helperText="Example: Emergency call triage prioritization model"
                  inputRef={refs.projectName}
                  label="Algorithm or project name"
                  onChange={(value) => setAnswer('projectName', value)}
                  placeholder="Emergency call triage prioritization model"
                  required
                  value={answers.projectName}
                />
                <AssessmentField
                  error={attemptedContinue && !answers.agency}
                  helperText="Name the accountable office, team, vendor manager, or working group."
                  inputRef={refs.agency}
                  label="Agency or team"
                  onChange={(value) => setAnswer('agency', value)}
                  placeholder="Public Health Analytics Team"
                  required
                  value={answers.agency}
                />
                <Grid container spacing={1.5}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <AssessmentField
                      label="Lifecycle stage"
                      onChange={(value) => setAnswer('lifecycleStage', value)}
                      placeholder="Pilot"
                      value={answers.lifecycleStage}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <AssessmentField
                      label="Build type"
                      onChange={(value) => setAnswer('buildType', value)}
                      placeholder="Vendor, in-house, adapted"
                      value={answers.buildType}
                    />
                  </Grid>
                </Grid>
                <AssessmentField
                  error={attemptedContinue && !answers.description}
                  helperText="Explain the decision or recommendation in terms a resident reviewer could repeat back."
                  inputRef={refs.description}
                  label="Plain-language description"
                  minRows={3}
                  multiline
                  onChange={(value) => setAnswer('description', value)}
                  placeholder="Describe what the system does, what decision it informs, and where people remain accountable."
                  required
                  value={answers.description}
                />
                <AssessmentField
                  error={attemptedContinue && !answers.impactedGroups}
                  helperText="Name residents, neighborhoods, services, staff workflows, facilities, or datasets that could be affected."
                  inputRef={refs.impactedGroups}
                  label="Impacted people, places, or things"
                  minRows={2}
                  multiline
                  onChange={(value) => setAnswer('impactedGroups', value)}
                  placeholder="Residents, neighborhoods, services, staff workflows, facilities, or datasets."
                  required
                  value={answers.impactedGroups}
                />
                <AssessmentField
                  helperText="Capture assumptions, source links, reviewer concerns, or items that need validation before sign-off."
                  label="Evidence, rationale, or follow-up needed"
                  minRows={2}
                  multiline
                  onChange={onNoteChange}
                  placeholder="Add source links, open questions, validation needs, or a short explanation a reviewer can audit later."
                  value={noteValue}
                />
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, lg: 5 }}>
              <ReviewerBrief answers={answers} noteValue={noteValue} />
            </Grid>
          </Grid>
          <ActionFooter
            blocked={missingCount > 0}
            notice={footerNotice}
            onBlockedContinue={onBlockedContinue}
            onContinue={next}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}

function AssessmentField({
  error = false,
  helperText,
  inputRef,
  label,
  minRows,
  multiline = false,
  onChange,
  placeholder,
  required = false,
  value,
}: {
  error?: boolean;
  helperText?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  label: string;
  minRows?: number;
  multiline?: boolean;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  value: string;
}) {
  return (
    <Box>
      <Stack alignItems="baseline" direction="row" spacing={0.5} sx={{ mb: 0.65 }}>
        <Typography color="primary.main" fontWeight={800} variant="body2">
          {label}
        </Typography>
        {required && (
          <Typography color="error.main" fontWeight={900} variant="caption">
            required
          </Typography>
        )}
      </Stack>
      <TextField
        error={error}
        fullWidth
        hiddenLabel
        inputRef={inputRef}
        minRows={minRows}
        multiline={multiline}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        size="small"
        sx={{
          '& .MuiFilledInput-root': {
            bgcolor: error ? alpha(brand.jhu.darkRed, 0.045) : alpha(brand.jhu.heritageBlue, 0.035),
            border: `1px solid ${error ? alpha(brand.jhu.darkRed, 0.42) : alpha(brand.jhu.heritageBlue, 0.11)}`,
            borderRadius: 1.5,
            boxShadow: error ? `inset 3px 0 0 ${brand.jhu.darkRed}` : 'inset 3px 0 0 transparent',
            transition: 'border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease',
            '&:before, &:after': {
              display: 'none',
            },
            '&.Mui-focused': {
              bgcolor: '#FFFFFF',
              borderColor: brand.jhu.mediumBlue,
              boxShadow: `inset 3px 0 0 ${brand.jhu.mediumBlue}`,
            },
          },
          '& .MuiFilledInput-input': {
            color: brand.neutral.ink,
            fontWeight: 650,
            py: multiline ? 1.2 : 1.05,
          },
        }}
        value={value}
        variant="filled"
      />
      {helperText && (
        <Typography color={error ? 'error.main' : 'text.secondary'} sx={{ mt: 0.55, px: 0.25 }} variant="caption">
          {helperText}
        </Typography>
      )}
    </Box>
  );
}

function ReviewerBrief({ answers, noteValue }: { answers: AssessmentAnswers; noteValue: string }) {
  const metadata = [
    { label: 'Agency', value: answers.agency || 'Not specified' },
    { label: 'Lifecycle', value: answers.lifecycleStage || 'Not specified' },
    { label: 'Build', value: answers.buildType || 'Not specified' },
  ];

  return (
    <Paper
      variant="outlined"
      sx={{
        bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
        borderColor: alpha(brand.jhu.heritageBlue, 0.14),
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          borderBottom: `1px solid ${alpha(brand.jhu.heritageBlue, 0.14)}`,
          px: 2,
          py: 1.6,
        }}
      >
        <Typography color="primary.main" fontWeight={900} variant="overline">
          Reviewer brief
        </Typography>
        <Typography fontWeight={900} sx={{ mt: 0.25 }}>
          {answers.projectName || 'Untitled assessment'}
        </Typography>
      </Box>
      <Stack spacing={1.75} sx={{ p: 2 }}>
        <Grid container spacing={1}>
          {metadata.map((item) => (
            <Grid key={item.label} size={{ xs: 12, sm: 4, lg: 12 }}>
              <Box>
                <Typography color="text.secondary" fontWeight={800} variant="caption">
                  {item.label}
                </Typography>
                <Typography fontWeight={800} variant="body2">
                  {item.value}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <BriefBlock
          label="Plain-language summary"
          value={answers.description || 'The reviewer brief will preview the project description as it is written.'}
        />
        <BriefBlock
          label="Affected context"
          value={answers.impactedGroups || 'Impacted people, places, services, and datasets will appear here.'}
        />
        <BriefBlock
          label="Evidence and follow-up"
          value={noteValue || 'Open evidence needs and reviewer concerns will be summarized here.'}
        />
      </Stack>
    </Paper>
  );
}

function BriefBlock({ label, value }: { label: string; value: string }) {
  return (
    <Box>
      <Typography color="primary.main" fontWeight={900} variant="caption">
        {label}
      </Typography>
      <Typography color="text.secondary" sx={{ mt: 0.35 }} variant="body2">
        {value}
      </Typography>
    </Box>
  );
}

function ActionFooter({
  blocked,
  notice,
  onBlockedContinue,
  onContinue,
}: {
  blocked: boolean;
  notice?: string;
  onBlockedContinue?: () => void;
  onContinue: () => void;
}) {
  return (
    <Paper
      variant="outlined"
      sx={{
        alignItems: { xs: 'stretch', sm: 'center' },
        bgcolor: notice ? alpha(brand.jhu.spiritBlue, 0.08) : alpha(brand.jhu.heritageBlue, 0.025),
        borderColor: notice ? alpha(brand.jhu.mediumBlue, 0.18) : brand.neutral.line,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 1.5,
        justifyContent: 'space-between',
        p: 1.4,
      }}
    >
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        {notice ? (
          <Alert
            icon={false}
            severity="info"
            sx={{
              bgcolor: 'transparent',
              color: 'text.secondary',
              p: 0,
              '& .MuiAlert-message': {
                p: 0,
              },
            }}
          >
            {notice}
          </Alert>
        ) : (
          <Typography color="text.secondary" fontWeight={700} variant="body2">
            This section is ready to continue.
          </Typography>
        )}
      </Box>
      <Button
        endIcon={<ArrowForwardIcon />}
        onClick={blocked ? onBlockedContinue : onContinue}
        sx={{ flexShrink: 0 }}
        variant="contained"
      >
        {blocked ? 'Review missing fields' : 'Continue'}
      </Button>
    </Paper>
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
  continueDisabled = false,
  footerNotice,
  noteValue,
  onNoteChange,
}: {
  kicker: string;
  title: string;
  body: string;
  children: React.ReactNode;
  next: () => void;
  continueDisabled?: boolean;
  footerNotice?: string;
  noteValue: string;
  onNoteChange: (value: string) => void;
}) {
  return (
    <Card>
      <CardContent sx={{ p: 0 }}>
        <Box
          sx={{
            borderBottom: `1px solid ${brand.neutral.line}`,
            px: { xs: 2.5, md: 3 },
            py: { xs: 2.3, md: 2.6 },
          }}
        >
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}>
            <Box sx={{ flexGrow: 1 }}>
              <Typography color="secondary.main" fontWeight={900} letterSpacing={0} variant="overline">
                {kicker}
              </Typography>
              <Typography
                sx={{
                  fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
                  fontWeight: 900,
                }}
                variant="h5"
              >
                {title}
              </Typography>
              <Typography color="text.secondary" sx={{ maxWidth: 820, mt: 0.65 }}>
                {body}
              </Typography>
            </Box>
            <Paper
              variant="outlined"
              sx={{
                alignSelf: { md: 'flex-start' },
                bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
                borderColor: alpha(brand.jhu.heritageBlue, 0.14),
                px: 1.25,
                py: 0.8,
              }}
            >
              <Typography color="text.secondary" fontWeight={900} variant="caption">
                Toolkit source
              </Typography>
              <Typography color="primary.main" fontWeight={900} variant="body2">
                {kicker}
              </Typography>
            </Paper>
          </Stack>
        </Box>

        <Grid container>
          <Grid
            size={{ xs: 12, lg: 8 }}
            sx={{
              borderRight: { lg: `1px solid ${brand.neutral.line}` },
              p: { xs: 2.5, md: 3 },
            }}
          >
            {children}
          </Grid>
          <Grid
            size={{ xs: 12, lg: 4 }}
            sx={{
              bgcolor: alpha(brand.jhu.heritageBlue, 0.025),
              p: { xs: 2.5, md: 3 },
            }}
          >
            <Stack spacing={2}>
              <Box>
                <Typography color="primary.main" fontWeight={900} variant="caption">
                  Decision record
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }} variant="body2">
                  Capture the reasoning that will help reviewers understand and defend this score later.
                </Typography>
              </Box>
              <AssessmentField
                helperText="Source links, assumptions, validation needs, reviewer concerns, or follow-up owners."
                label="Evidence, rationale, or follow-up needed"
                minRows={5}
                multiline
                onChange={onNoteChange}
                placeholder="Add the shortest defensible explanation for this section."
                value={noteValue}
              />
              <ActionFooter blocked={continueDisabled} notice={footerNotice} onContinue={next} />
            </Stack>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
}
