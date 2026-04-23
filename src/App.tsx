import AssessmentIcon from '@mui/icons-material/Assessment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import FlagIcon from '@mui/icons-material/Flag';
import MenuIcon from '@mui/icons-material/Menu';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import ShieldIcon from '@mui/icons-material/Shield';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import { alpha, useTheme } from '@mui/material/styles';
import { useEffect, useMemo, useState } from 'react';
import { AssessmentSection } from './components/AssessmentSection';
import { RiskChip } from './components/RiskChip';
import {
  type AssessmentAnswers,
  type ScoreCard,
  type SectionId,
  calculateScores,
  emptyAssessment,
  overallReadiness,
  recommendMitigations,
  sections,
} from './domain/toolkit';
import { brand, getRiskTone } from './theme/tokens';

const drawerWidth = 312;
const storageKey = 'ethics-toolkit-assessment-v1';

const phaseGroups: Array<{ label: string; ids: SectionId[] }> = [
  { label: 'Context', ids: ['setup'] },
  {
    label: 'Assess',
    ids: ['impact', 'data-use', 'accountability', 'third-party', 'historic-bias', 'technical-bias'],
  },
  { label: 'Manage', ids: ['mitigations'] },
  { label: 'Review', ids: ['review'] },
];

const sectionScoreMap: Partial<Record<SectionId, string[]>> = {
  impact: ['impact-risk'],
  'data-use': ['data-use-risk'],
  accountability: ['accountability-risk'],
  'third-party': ['third-party-risk'],
  'historic-bias': ['historic-bias-risk'],
  'technical-bias': ['technical-bias-risk'],
};

export default function App() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const [activeSection, setActiveSection] = useState<SectionId>('setup');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [answers, setAnswers] = useState<AssessmentAnswers>(() => {
    const stored = window.localStorage.getItem(storageKey);
    if (!stored) return emptyAssessment;
    try {
      return { ...emptyAssessment, ...JSON.parse(stored) };
    } catch {
      return emptyAssessment;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(answers));
  }, [answers]);

  const scores = useMemo(() => calculateScores(answers), [answers]);
  const readiness = useMemo(() => overallReadiness(scores), [scores]);
  const mitigations = useMemo(() => recommendMitigations(scores), [scores]);
  const sectionStates = useMemo(() => getSectionStates(answers, scores), [answers, scores]);
  const completedSections = sections.filter((section) => sectionStates[section.id].complete).length;
  const progress = Math.round((completedSections / sections.length) * 100);
  const currentIndex = sections.findIndex((section) => section.id === activeSection);
  const nextRequired = sections.find((section) => !sectionStates[section.id].complete);
  const highestRisk = getHighestRisk(scores);

  const setAnswer = <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => {
    setAnswers((current) => ({ ...current, [key]: value }));
  };

  const setMitigationAction = (
    id: number,
    patch: Partial<AssessmentAnswers['mitigationActions'][string]>,
  ) => {
    setAnswers((current) => {
      const key = String(id);
      const currentAction = current.mitigationActions[key] ?? {
        status: 'recommended',
        owner: '',
        dueDate: '',
        rationale: '',
      };

      return {
        ...current,
        mitigationActions: {
          ...current.mitigationActions,
          [key]: { ...currentAction, ...patch },
        },
      };
    });
  };

  const goNext = () => {
    const next = sections[Math.min(currentIndex + 1, sections.length - 1)];
    setActiveSection(next.id);
    setDrawerOpen(false);
  };

  const report = {
    project: {
      name: answers.projectName,
      agency: answers.agency,
      lifecycleStage: answers.lifecycleStage,
      buildType: answers.buildType,
      description: answers.description,
      impactedGroups: answers.impactedGroups,
    },
    scores,
    readiness,
    mitigations,
    notes: answers.notes,
    mitigationActions: answers.mitigationActions,
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <InstitutionalMasthead
        onMenu={() => setDrawerOpen(true)}
        showMenu={!isDesktop}
      />

      <Box sx={{ display: 'flex' }}>
        <NavigationDrawer
          activeSection={activeSection}
          onClose={() => setDrawerOpen(false)}
          onSelect={(id) => {
            setActiveSection(id);
            setDrawerOpen(false);
          }}
          open={isDesktop || drawerOpen}
          sectionStates={sectionStates}
          scores={scores}
          variant={isDesktop ? 'permanent' : 'temporary'}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            ml: { lg: `${drawerWidth}px` },
            px: { xs: 2, md: 4 },
            py: { xs: 2.5, md: 4 },
          }}
        >
          <ProjectHeader
            answers={answers}
            highestRisk={highestRisk}
            nextRequired={nextRequired?.id}
            onJumpToNext={() => nextRequired && setActiveSection(nextRequired.id)}
            progress={progress}
            readiness={readiness}
          />

          <Grid container spacing={3} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, xl: 8 }}>
              {activeSection === 'mitigations' ? (
                <MitigationPlanner
                  actions={answers.mitigationActions}
                  mitigations={mitigations}
                  onActionChange={setMitigationAction}
                />
              ) : activeSection === 'review' ? (
                <ReviewPanel
                  actions={answers.mitigationActions}
                  answers={answers}
                  highestRisk={highestRisk}
                  mitigations={mitigations}
                  readiness={readiness}
                  report={report}
                  scores={scores}
                />
              ) : (
                <AssessmentSection
                  answers={answers}
                  next={goNext}
                  section={activeSection}
                  setAnswer={setAnswer}
                />
              )}
            </Grid>

            <Grid size={{ xs: 12, xl: 4 }}>
              <Stack spacing={2.5} sx={{ position: { xl: 'sticky' }, top: { xl: 96 } }}>
                <RiskStack highestRisk={highestRisk} scores={scores} />
                <GuidancePanel section={activeSection} />
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

function InstitutionalMasthead({ showMenu, onMenu }: { showMenu: boolean; onMenu: () => void }) {
  return (
    <AppBar className="no-print" color="primary" elevation={0} position="sticky">
      <Toolbar sx={{ gap: 2, minHeight: { xs: 64, md: 72 } }}>
        {showMenu && (
          <IconButton color="inherit" edge="start" onClick={onMenu}>
            <MenuIcon />
          </IconButton>
        )}
        <ShieldIcon sx={{ color: brand.jhu.gold }} />
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography fontWeight={800} lineHeight={1.1}>
            Johns Hopkins University | GovEx Data & AI Ethics Assessment
          </Typography>
          <Typography color="primary.light" variant="caption">
            Bloomberg Center for Government Excellence | City Data Alliance and CDC data-program context
          </Typography>
        </Box>
        <Chip
          label="Based on toolkit beta materials"
          size="small"
          sx={{
            bgcolor: alpha(brand.jhu.white, 0.12),
            border: `1px solid ${alpha(brand.jhu.white, 0.24)}`,
            color: 'white',
            display: { xs: 'none', md: 'inline-flex' },
            fontWeight: 800,
          }}
        />
      </Toolbar>
    </AppBar>
  );
}

function ProjectHeader({
  answers,
  readiness,
  progress,
  highestRisk,
  nextRequired,
  onJumpToNext,
}: {
  answers: AssessmentAnswers;
  readiness: ReturnType<typeof overallReadiness>;
  progress: number;
  highestRisk?: ScoreCard;
  nextRequired?: SectionId;
  onJumpToNext: () => void;
}) {
  const nextLabel = sections.find((section) => section.id === nextRequired)?.label;

  return (
    <Paper
      sx={{
        border: `1px solid ${brand.neutral.line}`,
        mb: 3,
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          background:
            'linear-gradient(100deg, rgba(0,45,114,0.08), rgba(104,172,229,0.16) 55%, rgba(134,200,188,0.16))',
          borderBottom: `1px solid ${brand.neutral.line}`,
          px: { xs: 2.5, md: 3 },
          py: 2.5,
        }}
      >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography color="primary.main" fontWeight={800} variant="overline">
              Assessment workspace
            </Typography>
            <Typography variant="h3">
              {answers.projectName || 'Untitled algorithm risk assessment'}
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 820, mt: 0.75 }}>
              {answers.description ||
                'Document the intended use, score ethical risk, and convert the findings into a defensible mitigation plan.'}
            </Typography>
          </Box>
          <Stack direction={{ xs: 'row', md: 'column' }} spacing={1} sx={{ minWidth: { md: 220 } }}>
            <RiskChip value={readiness.value} />
            {highestRisk && <RiskChip value={highestRisk.value} />}
          </Stack>
        </Stack>
      </Box>

      <Stack
        alignItems={{ xs: 'stretch', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        sx={{ px: { xs: 2.5, md: 3 }, py: 2 }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Stack direction="row" justifyContent="space-between">
            <Typography color="text.secondary" fontWeight={700} variant="caption">
              Section completion
            </Typography>
            <Typography color="text.secondary" fontWeight={700} variant="caption">
              {progress}%
            </Typography>
          </Stack>
          <LinearProgress
            sx={{
              bgcolor: alpha(brand.jhu.heritageBlue, 0.1),
              height: 9,
              mt: 0.75,
              '& .MuiLinearProgress-bar': {
                bgcolor: brand.jhu.gold,
              },
            }}
            value={progress}
            variant="determinate"
          />
        </Box>
        <Button disabled={!nextRequired} onClick={onJumpToNext} variant="contained">
          {nextLabel ? `Next: ${nextLabel}` : 'Ready for review'}
        </Button>
      </Stack>
    </Paper>
  );
}

function NavigationDrawer({
  activeSection,
  open,
  variant,
  onClose,
  onSelect,
  sectionStates,
  scores,
}: {
  activeSection: SectionId;
  open: boolean;
  variant: 'permanent' | 'temporary';
  onClose: () => void;
  onSelect: (id: SectionId) => void;
  sectionStates: ReturnType<typeof getSectionStates>;
  scores: ScoreCard[];
}) {
  return (
    <Drawer
      ModalProps={{ keepMounted: true }}
      onClose={onClose}
      open={open}
      sx={{
        '& .MuiDrawer-paper': {
          bgcolor: 'background.paper',
          borderRight: `1px solid ${brand.neutral.line}`,
          width: drawerWidth,
        },
      }}
      variant={variant}
    >
      <Toolbar />
      <Box sx={{ p: 2.25 }}>
        <Typography color="primary.main" fontWeight={900} variant="overline">
          Assessment flow
        </Typography>
        <Stack spacing={2} sx={{ mt: 1.5 }}>
          {phaseGroups.map((phase) => (
            <Box key={phase.label}>
              <Typography color="text.secondary" fontWeight={800} sx={{ px: 1.5 }} variant="caption">
                {phase.label}
              </Typography>
              <List dense sx={{ mt: 0.5 }}>
                {phase.ids.map((id) => {
                  const section = sections.find((item) => item.id === id)!;
                  const state = sectionStates[id];
                  const score = getSectionScore(id, scores);

                  return (
                    <ListItemButton
                      key={id}
                      onClick={() => onSelect(id)}
                      selected={id === activeSection}
                      sx={{
                        borderRadius: 2.5,
                        mb: 0.5,
                        '&.Mui-selected': {
                          bgcolor: alpha(brand.jhu.spiritBlue, 0.18),
                          boxShadow: `inset 4px 0 0 ${brand.jhu.heritageBlue}`,
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 34 }}>
                        {state.complete ? (
                          <CheckCircleIcon color="success" fontSize="small" />
                        ) : (
                          <RadioButtonUncheckedIcon color="disabled" fontSize="small" />
                        )}
                      </ListItemIcon>
                      <ListItemText
                        primary={section.label}
                        secondary={section.eyebrow}
                        primaryTypographyProps={{ fontWeight: 800 }}
                      />
                      {score && score.value !== 'incomplete' && <RiskChip value={score.value} />}
                    </ListItemButton>
                  );
                })}
              </List>
            </Box>
          ))}
        </Stack>
      </Box>
    </Drawer>
  );
}

function RiskStack({ scores, highestRisk }: { scores: ScoreCard[]; highestRisk?: ScoreCard }) {
  const groups = [
    { label: 'Impact', ids: ['impact-risk', 'impact-scope'] },
    { label: 'Data Use', ids: ['data-use-risk'] },
    { label: 'Accountability', ids: ['accountability-risk', 'accessibility', 'third-party-risk'] },
    { label: 'Bias', ids: ['historic-bias-risk', 'representativeness-inaccuracy', 'training-risk', 'technical-bias-risk'] },
  ];

  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <AssessmentIcon color="primary" />
            <Typography variant="h6">Executive Risk Stack</Typography>
          </Stack>
          {highestRisk ? (
            <Paper
              variant="outlined"
              sx={{
                bgcolor: getRiskTone(highestRisk.value).background,
                borderColor: getRiskTone(highestRisk.value).border,
                p: 2,
              }}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <WarningAmberIcon sx={{ color: getRiskTone(highestRisk.value).accent }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={900}>Highest active concern</Typography>
                  <Typography color="text.secondary" variant="body2">
                    {highestRisk.label} from {highestRisk.source}
                  </Typography>
                </Box>
                <RiskChip value={highestRisk.value} />
              </Stack>
            </Paper>
          ) : (
            <Typography color="text.secondary">Complete the assessment to populate risk signals.</Typography>
          )}
          <Divider />
          {groups.map((group) => (
            <Box key={group.label}>
              <Typography color="primary.main" fontWeight={900} variant="caption">
                {group.label}
              </Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                {scores
                  .filter((score) => group.ids.includes(score.id))
                  .map((score) => (
                    <Stack key={score.id} direction="row" justifyContent="space-between" spacing={2}>
                      <Box>
                        <Typography fontWeight={700} variant="body2">
                          {score.label}
                        </Typography>
                        <Typography color="text.secondary" variant="caption">
                          {score.source}
                        </Typography>
                      </Box>
                      <RiskChip value={score.value} />
                    </Stack>
                  ))}
              </Stack>
            </Box>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}

function GuidancePanel({ section }: { section: SectionId }) {
  const guidance: Record<SectionId, { title: string; body: string; prompt: string }> = {
    setup: {
      title: 'Resident-centered context',
      body: 'Start by making the algorithm legible to reviewers. Plain-language context is a governance control, not just documentation.',
      prompt: 'Can someone outside the project explain who may be affected?',
    },
    impact: {
      title: 'Impact lens',
      body: 'Consider primary, secondary, and unexpected impacts before assigning scope or direction.',
      prompt: 'Have you named who benefits and who may be burdened?',
    },
    'data-use': {
      title: 'Data stewardship lens',
      body: 'Separate legal compatibility from public legitimacy. Trust risk matters even when a data use is defensible.',
      prompt: 'Would data subjects be surprised by this use?',
    },
    accountability: {
      title: 'Accountability lens',
      body: 'High automation with weak explainability or auditability should trigger stronger oversight before launch.',
      prompt: 'Could a resident challenge or understand a decision?',
    },
    'third-party': {
      title: 'Procurement lens',
      body: 'Vendor systems need clear monitoring, piloting, assumptions, and rebuild paths.',
      prompt: 'Can the agency verify how the method behaves?',
    },
    'historic-bias': {
      title: 'Historic bias lens',
      body: 'Distinguish societal and historical bias from technical data quality problems. Both are material.',
      prompt: 'What historical context shaped the source data?',
    },
    'technical-bias': {
      title: 'Technical bias lens',
      body: 'Representativeness, accuracy, training-data scope, and methodology combine into technical bias risk.',
      prompt: 'Does the data support the population and decision context?',
    },
    mitigations: {
      title: 'Action planning',
      body: 'Every mitigation should be traceable to the answer that triggered it and assigned to an owner before launch.',
      prompt: 'Which mitigation is required before implementation?',
    },
    review: {
      title: 'Review readiness',
      body: 'The final output should be clear enough for leadership sign-off and structured enough for later audit.',
      prompt: 'What remains unresolved or undocumented?',
    },
  };

  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <FactCheckIcon color="secondary" />
            <Typography variant="h6">{guidance[section].title}</Typography>
          </Stack>
          <Typography color="text.secondary">{guidance[section].body}</Typography>
          <Paper
            variant="outlined"
            sx={{
              bgcolor: alpha(brand.jhu.gold, 0.14),
              borderColor: alpha(brand.jhu.gold, 0.48),
              p: 1.5,
            }}
          >
            <Typography color="text.primary" fontWeight={800} variant="body2">
              Review prompt
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {guidance[section].prompt}
            </Typography>
          </Paper>
        </Stack>
      </CardContent>
    </Card>
  );
}

function MitigationPlanner({
  mitigations,
  actions,
  onActionChange,
}: {
  mitigations: ReturnType<typeof recommendMitigations>;
  actions: AssessmentAnswers['mitigationActions'];
  onActionChange: (id: number, patch: Partial<AssessmentAnswers['mitigationActions'][string]>) => void;
}) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography color="secondary.main" fontWeight={800} variant="overline">
              Part 2
            </Typography>
            <Typography variant="h4">Recommended mitigation plan</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Convert recommendations into an accountable launch plan. Track status, ownership, timing, and rationale
              while preserving the score trace that generated each mitigation.
            </Typography>
          </Box>
          <Divider />
          {mitigations.length === 0 ? (
            <Typography color="text.secondary">Complete assessment sections to generate mitigations.</Typography>
          ) : (
            <Stack spacing={2}>
              {mitigations.map((mitigation) => (
                <MitigationActionRow
                  action={actions[String(mitigation.id)]}
                  key={mitigation.id}
                  mitigation={mitigation}
                  onChange={(patch) => onActionChange(mitigation.id, patch)}
                />
              ))}
            </Stack>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function MitigationActionRow({
  mitigation,
  action,
  onChange,
}: {
  mitigation: ReturnType<typeof recommendMitigations>[number];
  action?: AssessmentAnswers['mitigationActions'][string];
  onChange: (patch: Partial<AssessmentAnswers['mitigationActions'][string]>) => void;
}) {
  const resolvedAction = action ?? {
    status: 'recommended',
    owner: '',
    dueDate: '',
    rationale: '',
  };

  return (
    <Paper
      variant="outlined"
      sx={{
        borderColor: brand.neutral.line,
        overflow: 'hidden',
      }}
    >
      <Grid container>
        <Grid
          size={{ xs: 12, md: 5 }}
          sx={{
            bgcolor: alpha(brand.jhu.spiritBlue, 0.08),
            borderRight: { md: `1px solid ${brand.neutral.line}` },
            p: 2.5,
          }}
        >
          <Stack spacing={1.5}>
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
              <Typography color="primary.main" fontWeight={900}>
                Mitigation {mitigation.id}
              </Typography>
              <Chip label={mitigation.theme} size="small" />
            </Stack>
            <Typography variant="h6">{mitigation.title}</Typography>
            <Typography color="text.secondary" variant="body2">
              {mitigation.detail}
            </Typography>
            <Stack direction="row" flexWrap="wrap" gap={1}>
              {mitigation.triggeredBy.map((trigger) => (
                <Chip key={trigger} label={trigger} size="small" variant="outlined" />
              ))}
            </Stack>
          </Stack>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }} sx={{ p: 2.5 }}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Status"
                onChange={(event) =>
                  onChange({
                    status: event.target.value as AssessmentAnswers['mitigationActions'][string]['status'],
                  })
                }
                select
                value={resolvedAction.status}
              >
                <MenuItem value="recommended">Recommended</MenuItem>
                <MenuItem value="accepted">Accepted</MenuItem>
                <MenuItem value="in-place">Already in place</MenuItem>
                <MenuItem value="not-applicable">Not applicable</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                fullWidth
                label="Owner"
                onChange={(event) => onChange({ owner: event.target.value })}
                placeholder="Name or team"
                value={resolvedAction.owner}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Target date"
                onChange={(event) => onChange({ dueDate: event.target.value })}
                type="date"
                value={resolvedAction.dueDate}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                helperText={
                  resolvedAction.status === 'rejected' || resolvedAction.status === 'not-applicable'
                    ? 'A rationale is required before sign-off.'
                    : 'Document evidence, implementation notes, or dependencies.'
                }
                label="Plan rationale / evidence"
                minRows={2}
                multiline
                onChange={(event) => onChange({ rationale: event.target.value })}
                value={resolvedAction.rationale}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Paper>
  );
}

function ReviewPanel({
  report,
  answers,
  scores,
  readiness,
  highestRisk,
  mitigations,
  actions,
}: {
  report: unknown;
  answers: AssessmentAnswers;
  scores: ScoreCard[];
  readiness: ReturnType<typeof overallReadiness>;
  highestRisk?: ScoreCard;
  mitigations: ReturnType<typeof recommendMitigations>;
  actions: AssessmentAnswers['mitigationActions'];
}) {
  const json = JSON.stringify(report, null, 2);
  const openNotes = Object.entries(answers.notes).filter(([, value]) => value.trim());
  const highConcerns = scores.filter((score) => ['significant', 'high', 'extreme', 'major-concerns'].includes(score.value));
  const acceptedMitigations = mitigations.filter((mitigation) => {
    const status = actions[String(mitigation.id)]?.status ?? 'recommended';
    return status === 'accepted' || status === 'in-place';
  });

  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography color="secondary.main" fontWeight={800} variant="overline">
              Leadership review
            </Typography>
            <Typography variant="h4">Assessment report</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              A meeting-ready summary for program managers, reviewers, and approvers. JSON remains available as a
              secondary technical export.
            </Typography>
          </Box>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 4 }}>
              <ReviewMetric label="Readiness" value={readiness.label} chip={readiness.value} />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <ReviewMetric
                label="Highest concern"
                value={highestRisk?.label ?? 'Not scored'}
                chip={highestRisk?.value ?? 'incomplete'}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <ReviewMetric
                label="Mitigation readiness"
                value={`${acceptedMitigations.length} of ${mitigations.length} accepted/in place`}
                chip={mitigations.length && acceptedMitigations.length === mitigations.length ? 'low' : 'medium'}
              />
            </Grid>
          </Grid>

          <Paper variant="outlined" sx={{ p: 2.5 }}>
            <Typography color="primary.main" fontWeight={900} variant="overline">
              Project summary
            </Typography>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography fontWeight={900}>{answers.projectName || 'Untitled assessment'}</Typography>
                <Typography color="text.secondary">{answers.agency || 'Agency/team not specified'}</Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <Typography color="text.secondary">
                  {answers.lifecycleStage || 'Lifecycle stage not specified'} | {answers.buildType || 'Build type not specified'}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Typography>{answers.description || 'No plain-language description has been entered.'}</Typography>
              </Grid>
            </Grid>
          </Paper>

          <Paper variant="outlined" sx={{ p: 2.5 }}>
            <Typography color="primary.main" fontWeight={900} variant="overline">
              Risk heatmap
            </Typography>
            <Grid container spacing={1.5} sx={{ mt: 0.5 }}>
              {scores.map((score) => (
                <Grid key={score.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Paper
                    variant="outlined"
                    sx={{
                      bgcolor: getRiskTone(score.value).background,
                      borderColor: getRiskTone(score.value).border,
                      p: 1.5,
                    }}
                  >
                    <Typography fontWeight={900} variant="body2">
                      {score.label}
                    </Typography>
                    <Typography color="text.secondary" variant="caption">
                      {score.source}
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      <RiskChip value={score.value} />
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper variant="outlined" sx={{ height: '100%', p: 2.5 }}>
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <FlagIcon color="error" />
                    <Typography variant="h6">Highest concerns</Typography>
                  </Stack>
                  {highConcerns.length ? (
                    highConcerns.map((score) => (
                      <Stack key={score.id} direction="row" justifyContent="space-between" spacing={2}>
                        <Typography fontWeight={800}>{score.label}</Typography>
                        <RiskChip value={score.value} />
                      </Stack>
                    ))
                  ) : (
                    <Typography color="text.secondary">No significant, high, or extreme risks have been scored yet.</Typography>
                  )}
                </Stack>
              </Paper>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper variant="outlined" sx={{ height: '100%', p: 2.5 }}>
                <Stack spacing={1.5}>
                  <Typography variant="h6">Open questions and evidence notes</Typography>
                  {openNotes.length ? (
                    openNotes.map(([key, value]) => (
                      <Box key={key}>
                        <Typography color="primary.main" fontWeight={900} variant="caption">
                          {key}
                        </Typography>
                        <Typography color="text.secondary" variant="body2">
                          {value}
                        </Typography>
                      </Box>
                    ))
                  ) : (
                    <Typography color="text.secondary">No section notes have been entered.</Typography>
                  )}
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          <Paper variant="outlined" sx={{ p: 2.5 }}>
            <Typography color="primary.main" fontWeight={900} variant="overline">
              Required mitigation actions
            </Typography>
            <Stack spacing={1.25} sx={{ mt: 1 }}>
              {mitigations.length ? (
                mitigations.map((mitigation) => {
                  const action = actions[String(mitigation.id)];
                  return (
                    <Stack
                      key={mitigation.id}
                      alignItems={{ xs: 'flex-start', sm: 'center' }}
                      direction={{ xs: 'column', sm: 'row' }}
                      justifyContent="space-between"
                      spacing={1.5}
                    >
                      <Box>
                        <Typography fontWeight={900}>{mitigation.title}</Typography>
                        <Typography color="text.secondary" variant="caption">
                          Owner: {action?.owner || 'Unassigned'} | Target: {action?.dueDate || 'Not set'}
                        </Typography>
                      </Box>
                      <Chip label={action?.status ?? 'recommended'} size="small" />
                    </Stack>
                  );
                })
              ) : (
                <Typography color="text.secondary">Complete the assessment to generate mitigation actions.</Typography>
              )}
            </Stack>
          </Paper>

          <Paper
            variant="outlined"
            sx={{
              bgcolor: alpha(brand.jhu.heritageBlue, 0.04),
              p: 2.5,
            }}
          >
            <Typography variant="h6">Sign-off</Typography>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField fullWidth label="Program manager" />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField fullWidth label="Reviewer" />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField InputLabelProps={{ shrink: true }} fullWidth label="Review date" type="date" />
              </Grid>
            </Grid>
          </Paper>

          <Stack className="no-print" direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button onClick={() => window.print()} variant="contained">
              Print report
            </Button>
            <Button onClick={() => navigator.clipboard.writeText(json)} variant="outlined">
              Copy JSON report
            </Button>
          </Stack>

          <Box className="no-print" component="details">
            <Box component="summary" sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 900 }}>
              Technical JSON export
            </Box>
            <Paper
              component="pre"
              sx={{
                bgcolor: '#112532',
                color: '#f7f1e2',
                maxHeight: 420,
                mt: 1.5,
                overflow: 'auto',
                p: 2,
                whiteSpace: 'pre-wrap',
              }}
            >
              {json}
            </Paper>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

function ReviewMetric({ label, value, chip }: { label: string; value: string; chip: string }) {
  return (
    <Paper variant="outlined" sx={{ height: '100%', p: 2 }}>
      <Typography color="text.secondary" fontWeight={900} variant="caption">
        {label}
      </Typography>
      <Typography fontWeight={900} sx={{ my: 1 }}>
        {value}
      </Typography>
      <RiskChip value={chip} />
    </Paper>
  );
}

function getSectionScore(section: SectionId, scores: ScoreCard[]) {
  const scoreIds = sectionScoreMap[section] ?? [];
  return scores.find((score) => scoreIds.includes(score.id));
}

function getSectionStates(answers: AssessmentAnswers, scores: ScoreCard[]) {
  return Object.fromEntries(
    sections.map((section) => {
      const score = getSectionScore(section.id, scores);
      const complete =
        section.id === 'setup'
          ? Boolean(answers.projectName && answers.description)
          : section.id === 'mitigations'
            ? recommendMitigations(scores).length > 0
            : section.id === 'review'
              ? scores.some((item) => item.value !== 'incomplete')
              : Boolean(score && score.value !== 'incomplete');

      return [section.id, { complete }];
    }),
  ) as Record<SectionId, { complete: boolean }>;
}

function getHighestRisk(scores: ScoreCard[]) {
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
    broad: 5,
  };

  return scores
    .filter((score) => rank[score.value])
    .sort((a, b) => rank[b.value] - rank[a.value])[0];
}
