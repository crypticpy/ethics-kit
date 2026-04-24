import AssessmentIcon from '@mui/icons-material/Assessment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import FlagIcon from '@mui/icons-material/Flag';
import MenuIcon from '@mui/icons-material/Menu';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import ShieldIcon from '@mui/icons-material/Shield';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import Alert from '@mui/material/Alert';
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
import Snackbar from '@mui/material/Snackbar';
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
import { sampleAssessment } from './domain/sampleAssessment';
import {
  getHighestRisk,
  getSectionScore,
  getSectionStates,
  isMitigationActionComplete,
  isReviewReady,
} from './domain/workflow';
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

function readStoredAssessment() {
  const stored = window.localStorage.getItem(storageKey);
  if (!stored) return emptyAssessment;

  try {
    const parsed = JSON.parse(stored) as Partial<AssessmentAnswers>;
    return {
      ...emptyAssessment,
      ...parsed,
      notes: {
        ...emptyAssessment.notes,
        ...parsed.notes,
      },
      signOff: {
        ...emptyAssessment.signOff,
        ...parsed.signOff,
      },
      mitigationActions: {
        ...emptyAssessment.mitigationActions,
        ...parsed.mitigationActions,
      },
    };
  } catch {
    return emptyAssessment;
  }
}

export default function App() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('lg'));
  const [activeSection, setActiveSection] = useState<SectionId>('setup');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<Date | null>(null);
  const [answers, setAnswers] = useState<AssessmentAnswers>(readStoredAssessment);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(answers));
    setLastSavedAt(new Date());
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

  const setSignOff = (patch: Partial<AssessmentAnswers['signOff']>) => {
    setAnswers((current) => ({
      ...current,
      signOff: {
        ...current.signOff,
        ...patch,
      },
    }));
  };

  const goNext = () => {
    const next = sections[Math.min(currentIndex + 1, sections.length - 1)];
    setActiveSection(next.id);
    setDrawerOpen(false);
  };

  const report = {
    attribution: {
      source: 'Ethics & Algorithms Toolkit beta',
      sourceUrl: 'https://ethicstoolkit.ai/',
      collaborators: [
        'Center for Government Excellence at Johns Hopkins University',
        'City and County of San Francisco',
        'Harvard DataSmart',
        'Data Community DC',
      ],
      sourceLicense: 'Creative Commons Attribution 4.0 International',
      adaptationNote: 'Interactive open-source software adaptation; not an official product unless explicitly adopted.',
    },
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
    signOff: answers.signOff,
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
            activeSection={activeSection}
            answers={answers}
            highestRisk={highestRisk}
            lastSavedAt={lastSavedAt}
            onLoadSample={() => setAnswers(sampleAssessment)}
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
                  onSignOffChange={setSignOff}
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
                <ReviewerLens
                  answers={answers}
                  highestRisk={highestRisk}
                  scores={scores}
                  section={activeSection}
                  sectionStates={sectionStates}
                />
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
    <AppBar
      className="no-print"
      color="primary"
      elevation={0}
      position="sticky"
      sx={{
        ml: { lg: `${drawerWidth}px` },
        width: { lg: `calc(100% - ${drawerWidth}px)` },
      }}
    >
      <Toolbar sx={{ gap: 2, minHeight: { xs: 60, md: 64 } }}>
        {showMenu && (
          <IconButton color="inherit" edge="start" onClick={onMenu}>
            <MenuIcon />
          </IconButton>
        )}
        <ShieldIcon sx={{ color: brand.jhu.gold }} />
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography fontWeight={800} lineHeight={1.1}>
            Ethics & Algorithms Toolkit App
          </Typography>
          <Typography color="primary.light" variant="caption">
            Adapted from the GovEx / San Francisco / Harvard DataSmart / Data Community DC toolkit beta
          </Typography>
        </Box>
        <Chip
          label="CC BY 4.0 source materials"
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
  activeSection,
  answers,
  readiness,
  progress,
  highestRisk,
  lastSavedAt,
  onLoadSample,
  nextRequired,
  onJumpToNext,
}: {
  activeSection: SectionId;
  answers: AssessmentAnswers;
  readiness: ReturnType<typeof overallReadiness>;
  progress: number;
  highestRisk?: ScoreCard;
  lastSavedAt: Date | null;
  onLoadSample: () => void;
  nextRequired?: SectionId;
  onJumpToNext: () => void;
}) {
  const nextLabel = sections.find((section) => section.id === nextRequired)?.label;
  const activeLabel = sections.find((section) => section.id === activeSection)?.label;
  const primaryActionLabel =
    nextRequired && nextRequired === activeSection
      ? `Complete ${activeLabel}`
      : nextLabel
        ? `Next: ${nextLabel}`
        : 'Ready for review';
  const savedLabel = lastSavedAt
    ? `Saved ${lastSavedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`
    : 'Autosave ready';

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
          py: { xs: 1.75, md: 1.85 },
        }}
      >
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.75}>
          <Box sx={{ flexGrow: 1 }}>
            <Stack direction="row" flexWrap="wrap" gap={1.25} sx={{ mb: 0.5 }}>
              <Typography color="primary.main" fontWeight={800} variant="overline">
                Assessment workspace
              </Typography>
              <Typography color="text.secondary" fontWeight={700} variant="caption">
                {savedLabel}
              </Typography>
              {answers.projectName === sampleAssessment.projectName && (
                <Chip
                  label="Sample data"
                  size="small"
                  sx={{
                    bgcolor: alpha(brand.jhu.gold, 0.18),
                    border: `1px solid ${alpha(brand.jhu.gold, 0.45)}`,
                    color: brand.neutral.ink,
                    fontWeight: 800,
                    height: 22,
                  }}
                />
              )}
            </Stack>
            <Typography variant="h4">
              {answers.projectName || 'Untitled algorithm risk assessment'}
            </Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 820, mt: 0.5 }} variant="body2">
              {answers.description ||
                'Document the intended use, score ethical risk, and convert the findings into a defensible mitigation plan.'}
            </Typography>
            {!answers.projectName && (
              <Button
                onClick={onLoadSample}
                size="small"
                sx={{ mt: 0.75, px: 0 }}
                variant="text"
              >
                Load sample assessment
              </Button>
            )}
          </Box>
          <Stack direction={{ xs: 'column', sm: 'row', md: 'column' }} spacing={1} sx={{ minWidth: { md: 240 } }}>
            <HeaderRiskMetric label="Launch readiness" value={readiness.value} />
            <HeaderRiskMetric label="Highest active risk" value={highestRisk?.value ?? 'incomplete'} />
          </Stack>
        </Stack>
      </Box>

      <Stack
        alignItems={{ xs: 'stretch', md: 'center' }}
        direction={{ xs: 'column', md: 'row' }}
        spacing={1.25}
        sx={{ px: { xs: 2.5, md: 3 }, py: 1.15 }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Stack direction="row" justifyContent="space-between">
            <Typography color="text.secondary" fontWeight={700} variant="caption">
              Assessment completion
            </Typography>
            <Typography color="text.secondary" fontWeight={700} variant="caption">
              {progress}%
            </Typography>
          </Stack>
          <LinearProgress
            sx={{
              bgcolor: alpha(brand.jhu.heritageBlue, 0.1),
              height: 7,
              mt: 0.75,
              '& .MuiLinearProgress-bar': {
                bgcolor: brand.jhu.gold,
              },
            }}
            value={progress}
            variant="determinate"
          />
        </Box>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <Button disabled={!nextRequired} onClick={onJumpToNext} variant="contained">
            {primaryActionLabel}
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

function HeaderRiskMetric({ label, value }: { label: string; value: string }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        alignItems: 'center',
        bgcolor: alpha(getRiskTone(value).background, 0.72),
        borderColor: getRiskTone(value).border,
        display: 'flex',
        gap: 1,
        justifyContent: 'space-between',
        px: 1.25,
        py: 0.75,
      }}
    >
      <Typography color="text.secondary" fontWeight={800} variant="caption">
        {label}
      </Typography>
      <RiskChip value={value} />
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
  const completedCount = sections.filter((section) => sectionStates[section.id].complete).length;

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
      <Box sx={{ p: 2 }}>
        <Typography color="primary.main" fontWeight={900} variant="overline">
          Assessment flow
        </Typography>
        <Paper
          variant="outlined"
          sx={{
            bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
            mt: 1.25,
            overflow: 'hidden',
            px: 1.5,
            py: 1,
          }}
        >
          <Typography color="text.secondary" fontWeight={800} variant="caption">
            {completedCount} of {sections.length} sections complete
          </Typography>
          <LinearProgress
            sx={{
              bgcolor: alpha(brand.jhu.heritageBlue, 0.08),
              height: 4,
              mt: 0.8,
              '& .MuiLinearProgress-bar': {
                bgcolor: brand.jhu.gold,
              },
            }}
            value={(completedCount / sections.length) * 100}
            variant="determinate"
          />
        </Paper>
        <Stack spacing={1.25} sx={{ mt: 1.5 }}>
          {phaseGroups.map((phase) => (
            <Box key={phase.label}>
              <Typography color="text.secondary" fontWeight={800} sx={{ px: 1.5 }} variant="caption">
                {phase.label}
              </Typography>
              <List dense sx={{ mt: 0.35, py: 0 }}>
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
                        borderRadius: 1.5,
                        mb: 0.25,
                        py: 0.8,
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

function ReviewerLens({
  answers,
  highestRisk,
  scores,
  section,
  sectionStates,
}: {
  answers: AssessmentAnswers;
  highestRisk?: ScoreCard;
  scores: ScoreCard[];
  section: SectionId;
  sectionStates: ReturnType<typeof getSectionStates>;
}) {
  const lens = getLensGuidance(section);
  const liveCue = getLiveReviewerCue(section, answers, scores);
  const blockers = getReviewerBlockers(section, answers, scores);
  const nextUnlocks = sections
    .filter((item) => !sectionStates[item.id].complete)
    .slice(0, 3)
    .map((item) => item.label);
  const scoredSignals = scores.filter((score) => score.value !== 'incomplete');

  return (
    <Card>
      <CardContent sx={{ p: 2.4 }}>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <FactCheckIcon color="secondary" />
            <Box>
              <Typography variant="h6">Reviewer Lens</Typography>
              <Typography color="text.secondary" fontWeight={800} variant="caption">
                {sections.find((item) => item.id === section)?.label}
              </Typography>
            </Box>
          </Stack>

          <Paper
            variant="outlined"
            sx={{
              bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
              borderColor: alpha(brand.jhu.heritageBlue, 0.13),
              p: 1.45,
            }}
          >
            <Typography color="primary.main" fontWeight={900} variant="caption">
              Section objective
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.4 }} variant="body2">
              {lens.body}
            </Typography>
          </Paper>

          <Paper
            variant="outlined"
            sx={{
              bgcolor: alpha(brand.jhu.gold, 0.12),
              borderColor: alpha(brand.jhu.gold, 0.46),
              p: 1.45,
            }}
          >
            <Typography color="text.primary" fontWeight={900} variant="caption">
              {liveCue ? 'Live reviewer cue' : 'Reviewer question'}
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 0.35 }} variant="body2">
              {liveCue ?? lens.prompt}
            </Typography>
          </Paper>

          {blockers.length > 0 && (
            <Box>
              <Typography color="primary.main" fontWeight={900} variant="caption">
                Current blockers
              </Typography>
              <Stack spacing={0.7} sx={{ mt: 0.7 }}>
                {blockers.map((blocker) => (
                  <Typography color="text.secondary" fontWeight={700} key={blocker} variant="body2">
                    {blocker}
                  </Typography>
                ))}
              </Stack>
            </Box>
          )}

          {highestRisk && (
            <Paper
              variant="outlined"
              sx={{
                bgcolor: getRiskTone(highestRisk.value).background,
                borderColor: getRiskTone(highestRisk.value).border,
                p: 1.45,
              }}
            >
              <Stack direction="row" spacing={1.25} alignItems="center">
                <WarningAmberIcon sx={{ color: getRiskTone(highestRisk.value).accent }} />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={900} variant="body2">
                    Highest active concern
                  </Typography>
                  <Typography color="text.secondary" variant="caption">
                    {highestRisk.label} from {highestRisk.source}
                  </Typography>
                </Box>
                <RiskChip value={highestRisk.value} />
              </Stack>
            </Paper>
          )}

          {scoredSignals.length > 0 ? (
            <Box component="details">
              <Box component="summary" sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 900 }}>
                Score reasoning
              </Box>
              <Stack spacing={1} sx={{ mt: 1 }}>
                {scoredSignals.slice(0, 5).map((score) => (
                  <ScoreDisclosure answers={answers} key={score.id} score={score} />
                ))}
              </Stack>
            </Box>
          ) : (
            <Paper
              variant="outlined"
              sx={{
                bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
                p: 1.35,
              }}
            >
              <Typography color="primary.main" fontWeight={900} variant="caption">
                Next unlocks
              </Typography>
              <Stack spacing={0.65} sx={{ mt: 0.75 }}>
                {(nextUnlocks.length ? nextUnlocks : ['Ready for review']).map((item) => (
                  <Typography color="text.secondary" fontWeight={800} key={item} variant="body2">
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Paper>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function RiskStack({
  answers,
  scores,
  highestRisk,
}: {
  answers: AssessmentAnswers;
  scores: ScoreCard[];
  highestRisk?: ScoreCard;
}) {
  const hasAnyScoredSignal = scores.some((score) => score.value !== 'incomplete');
  const groups = [
    { label: 'Impact', ids: ['impact-risk', 'impact-scope'] },
    { label: 'Data Use', ids: ['data-use-risk'] },
    { label: 'Accountability', ids: ['accountability-risk', 'accessibility', 'third-party-risk'] },
    { label: 'Bias', ids: ['historic-bias-risk', 'representativeness-inaccuracy', 'training-risk', 'technical-bias-risk'] },
  ];

  return (
    <Card>
      <CardContent sx={{ p: 2.25 }}>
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
            <Typography color="text.secondary">Risk signals will appear after each section is scored.</Typography>
          )}
          {hasAnyScoredSignal ? (
            <>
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
                        <ScoreDisclosure answers={answers} key={score.id} score={score} />
                      ))}
                  </Stack>
                </Box>
              ))}
            </>
          ) : (
            <Paper
              variant="outlined"
              sx={{
                bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
                p: 1.35,
              }}
            >
              <Typography color="primary.main" fontWeight={900} variant="caption">
                Next unlocks
              </Typography>
              <Stack spacing={0.75} sx={{ mt: 0.75 }}>
                {['Complete Project Setup', 'Score Impact', 'Review Data Use'].map((item) => (
                  <Typography color="text.secondary" fontWeight={700} key={item} variant="body2">
                    {item}
                  </Typography>
                ))}
              </Stack>
            </Paper>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function ScoreDisclosure({ answers, score }: { answers: AssessmentAnswers; score: ScoreCard }) {
  return (
    <Box
      component="details"
      sx={{
        '& summary': {
          cursor: 'pointer',
          listStyle: 'none',
        },
        '& summary::-webkit-details-marker': {
          display: 'none',
        },
        '&[open]': {
          pb: 0.5,
        },
      }}
    >
      <Stack
        alignItems="center"
        component="summary"
        direction="row"
        justifyContent="space-between"
        spacing={2}
      >
        <Box>
          <Typography fontWeight={700} variant="body2">
            {score.label}
          </Typography>
          <Typography color="text.secondary" variant="caption">
            {score.source}
          </Typography>
        </Box>
        {score.value === 'incomplete' ? (
          <Typography color="text.secondary" fontWeight={800} variant="caption">
            Incomplete
          </Typography>
        ) : (
          <RiskChip value={score.value} />
        )}
      </Stack>
      <Typography color="text.secondary" sx={{ mt: 0.75, pr: 1 }} variant="caption">
        {explainScore(score, answers)}
      </Typography>
    </Box>
  );
}

function GuidancePanel({
  answers,
  scores,
  section,
}: {
  answers: AssessmentAnswers;
  scores: ScoreCard[];
  section: SectionId;
}) {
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
  const liveCue = getLiveReviewerCue(section, answers, scores);

  return (
    <Card>
      <CardContent sx={{ p: 2.25 }}>
        <Stack spacing={1.6}>
          <Stack direction="row" spacing={1} alignItems="center">
            <FactCheckIcon color="secondary" />
            <Typography variant="h6">{guidance[section].title}</Typography>
          </Stack>
          <Typography color="text.secondary" variant="body2">
            {guidance[section].body}
          </Typography>
          <Paper
            variant="outlined"
            sx={{
              bgcolor: alpha(brand.jhu.gold, 0.14),
              borderColor: alpha(brand.jhu.gold, 0.48),
              p: 1.25,
            }}
          >
            <Typography color="text.primary" fontWeight={800} variant="body2">
              {liveCue ? 'Live reviewer cue' : 'Review prompt'}
            </Typography>
            <Typography color="text.secondary" variant="body2">
              {liveCue ?? guidance[section].prompt}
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
      <CardContent sx={{ p: 0 }}>
        <Box
          sx={{
            borderBottom: `1px solid ${brand.neutral.line}`,
            px: { xs: 2.5, md: 3 },
            py: { xs: 2.3, md: 2.6 },
          }}
        >
          <Typography color="secondary.main" fontWeight={900} variant="overline">
            Part 2
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
              fontWeight: 900,
            }}
            variant="h5"
          >
            Recommended mitigation plan
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 920, mt: 0.65 }}>
            Convert recommendations into an accountable launch plan. Track status, ownership, timing, and rationale
            while preserving the score trace that generated each mitigation.
          </Typography>
        </Box>
        <Stack spacing={2.25} sx={{ p: { xs: 2.5, md: 3 } }}>
          {mitigations.length === 0 ? (
            <Paper
              variant="outlined"
              sx={{
                bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
                borderColor: alpha(brand.jhu.heritageBlue, 0.14),
                p: 2,
              }}
            >
              <Typography fontWeight={900}>No mitigations generated yet</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Complete the scoring sections first. Once risks are scored, this area will become an action plan with
                triggered recommendations, owners, target dates, and review rationale.
              </Typography>
            </Paper>
          ) : (
            <Stack spacing={1.5}>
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
  const actionReady = isMitigationActionComplete(resolvedAction);
  const needsOwnerAndDate = resolvedAction.status === 'accepted';
  const needsRationale =
    resolvedAction.status === 'in-place' ||
    resolvedAction.status === 'rejected' ||
    resolvedAction.status === 'not-applicable';

  return (
    <Paper
      variant="outlined"
      sx={{
        borderColor: actionReady ? alpha(brand.jhu.homewoodGreen, 0.32) : alpha(brand.jhu.heritageBlue, 0.14),
        boxShadow: actionReady ? `inset 3px 0 0 ${brand.jhu.homewoodGreen}` : `inset 3px 0 0 ${alpha(brand.jhu.heritageBlue, 0.18)}`,
        overflow: 'hidden',
      }}
    >
      <Grid container>
        <Grid
          size={{ xs: 12, md: 5 }}
          sx={{
            bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
            borderRight: { md: `1px solid ${brand.neutral.line}` },
            p: 2,
          }}
        >
          <Stack spacing={1.2}>
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
              <Typography color="primary.main" fontWeight={900}>
                Mitigation {mitigation.id}
              </Typography>
              <Chip
                label={mitigation.theme}
                size="small"
                sx={{
                  bgcolor: '#FFFFFF',
                  border: `1px solid ${brand.neutral.line}`,
                  fontWeight: 800,
                }}
              />
            </Stack>
            <Typography fontWeight={900}>{mitigation.title}</Typography>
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
        <Grid size={{ xs: 12, md: 7 }} sx={{ p: 2 }}>
          <Grid container spacing={1.5}>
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
                error={needsOwnerAndDate && !resolvedAction.owner}
                fullWidth
                label="Owner"
                onChange={(event) => onChange({ owner: event.target.value })}
                placeholder="Name or team"
                required={needsOwnerAndDate}
                value={resolvedAction.owner}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                error={needsOwnerAndDate && !resolvedAction.dueDate}
                InputLabelProps={{ shrink: true }}
                fullWidth
                label="Target date"
                onChange={(event) => onChange({ dueDate: event.target.value })}
                required={needsOwnerAndDate}
                type="date"
                value={resolvedAction.dueDate}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                error={needsRationale && !resolvedAction.rationale}
                fullWidth
                helperText={
                  needsRationale
                    ? 'A rationale is required before sign-off.'
                    : needsOwnerAndDate
                      ? 'Accepted mitigations need an owner and target date.'
                      : 'Document evidence, implementation notes, or dependencies.'
                }
                label="Plan rationale / evidence"
                minRows={2}
                multiline
                onChange={(event) => onChange({ rationale: event.target.value })}
                required={needsRationale}
                value={resolvedAction.rationale}
              />
            </Grid>
            {!actionReady && (
              <Grid size={{ xs: 12 }}>
                <Alert severity="info">
                  Set a final status and fill the required follow-up fields before this mitigation is review-ready.
                </Alert>
              </Grid>
            )}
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
  onSignOffChange,
}: {
  report: unknown;
  answers: AssessmentAnswers;
  scores: ScoreCard[];
  readiness: ReturnType<typeof overallReadiness>;
  highestRisk?: ScoreCard;
  mitigations: ReturnType<typeof recommendMitigations>;
  actions: AssessmentAnswers['mitigationActions'];
  onSignOffChange: (patch: Partial<AssessmentAnswers['signOff']>) => void;
}) {
  const [copyOpen, setCopyOpen] = useState(false);
  const json = JSON.stringify(report, null, 2);
  const openNotes = Object.entries(answers.notes).filter(([, value]) => value.trim());
  const highConcerns = scores.filter((score) => ['significant', 'high', 'extreme', 'major-concerns'].includes(score.value));
  const completedMitigations = mitigations.filter((mitigation) =>
    isMitigationActionComplete(actions[String(mitigation.id)]),
  );

  return (
    <Card>
      <CardContent sx={{ p: 0 }}>
        <Box
          sx={{
            bgcolor: alpha(brand.jhu.heritageBlue, 0.035),
            borderBottom: `1px solid ${brand.neutral.line}`,
            px: { xs: 2.5, md: 3 },
            py: { xs: 2.3, md: 2.6 },
          }}
        >
          <Typography color="secondary.main" fontWeight={900} variant="overline">
            Leadership review
          </Typography>
          <Typography
            sx={{
              fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
              fontWeight: 900,
            }}
            variant="h5"
          >
            Assessment report
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 900, mt: 0.65 }}>
            A meeting-ready summary for program managers, reviewers, and approvers. JSON remains available as a
            secondary technical export.
          </Typography>
        </Box>
        <Stack spacing={2.5} sx={{ p: { xs: 2.5, md: 3 } }}>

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
                value={`${completedMitigations.length} of ${mitigations.length} review-ready`}
                chip={mitigations.length && completedMitigations.length === mitigations.length ? 'low' : 'medium'}
              />
            </Grid>
          </Grid>

          <Paper className="print-avoid-break" variant="outlined" sx={{ borderColor: alpha(brand.jhu.heritageBlue, 0.14), p: 2.25 }}>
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

          <Paper className="print-avoid-break" variant="outlined" sx={{ borderColor: alpha(brand.jhu.heritageBlue, 0.14), p: 2.25 }}>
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
              <Paper variant="outlined" sx={{ borderColor: alpha(brand.jhu.heritageBlue, 0.14), height: '100%', p: 2.25 }}>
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
              <Paper variant="outlined" sx={{ borderColor: alpha(brand.jhu.heritageBlue, 0.14), height: '100%', p: 2.25 }}>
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

          <Paper className="print-avoid-break" variant="outlined" sx={{ borderColor: alpha(brand.jhu.heritageBlue, 0.14), p: 2.25 }}>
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
              borderColor: alpha(brand.jhu.heritageBlue, 0.14),
              p: 2.25,
            }}
          >
            <Typography variant="h6">Sign-off</Typography>
            <Typography color="text.secondary" sx={{ mt: 0.5 }} variant="body2">
              These fields are saved with the assessment record and required before the review step is complete.
            </Typography>
            <Grid container spacing={2} sx={{ mt: 0.5 }}>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="Program manager"
                  onChange={(event) => onSignOffChange({ programManager: event.target.value })}
                  required
                  value={answers.signOff.programManager}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="Reviewer"
                  onChange={(event) => onSignOffChange({ reviewer: event.target.value })}
                  required
                  value={answers.signOff.reviewer}
                />
              </Grid>
              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  label="Review date"
                  onChange={(event) => onSignOffChange({ reviewDate: event.target.value })}
                  required
                  type="date"
                  value={answers.signOff.reviewDate}
                />
              </Grid>
            </Grid>
          </Paper>

          <Paper
            className="print-avoid-break"
            variant="outlined"
            sx={{ borderColor: alpha(brand.jhu.heritageBlue, 0.14), p: 2.25 }}
          >
            <Typography color="primary.main" fontWeight={900} variant="overline">
              Attribution
            </Typography>
            <Typography color="text.secondary" variant="body2">
              This report was generated by an interactive software adaptation of the Ethics & Algorithms Toolkit beta
              materials. The beta toolkit credits collaboration among the Center for Government Excellence at Johns
              Hopkins University, the City and County of San Francisco, Harvard DataSmart, and Data Community DC. Source
              materials are identified by the beta site as Creative Commons Attribution 4.0 International.
            </Typography>
          </Paper>

          <Stack className="no-print" direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button onClick={() => window.print()} variant="contained">
              Print report
            </Button>
            <Button
              onClick={() => {
                void navigator.clipboard.writeText(json).then(() => setCopyOpen(true));
              }}
              variant="outlined"
            >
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
      <Snackbar
        autoHideDuration={2400}
        onClose={() => setCopyOpen(false)}
        open={copyOpen}
      >
        <Alert severity="success" variant="filled">
          JSON report copied
        </Alert>
      </Snackbar>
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

function explainScore(score: ScoreCard, answers: AssessmentAnswers) {
  if (score.value === 'incomplete') return 'This score is waiting on required answers before it can be trusted.';

  switch (score.id) {
    case 'impact-scope':
      return `Based on the selected scope estimate: ${answers.impactScope}.`;
    case 'impact-risk':
      return `Combines impact scope (${answers.impactScope || 'unset'}) with impact direction (${answers.impactDirection || 'unset'}).`;
    case 'data-use-risk':
      return `Combines data-use compatibility (${answers.dataConsistency || 'unset'}) with public perception (${answers.dataPerception || 'unset'}).`;
    case 'accessibility':
      return `Combines auditability (${answers.auditability || 'unset'}) with explainability (${answers.explainability || 'unset'}).`;
    case 'accountability-risk':
      return `Combines automation level (${answers.automation || 'unset'}) with accessibility concerns.`;
    case 'third-party-risk':
      return `Based on ${answers.thirdPartyControls.length} verified third-party controls.`;
    case 'historic-bias-risk':
      return `Uses the historic bias rating selected in Step 5: ${answers.historicBias}.`;
    case 'representativeness-inaccuracy':
      return `Combines representativeness (${answers.representativeness || 'unset'}) with inaccuracy (${answers.inaccuracy || 'unset'}).`;
    case 'training-risk':
      return `Compares actual training data source (${answers.actualTrainingSource || 'unset'}) with desired source (${answers.desiredTrainingSource || 'unset'}).`;
    case 'methodology-risk':
      return 'Combines third-party methodology controls with training-data scope.';
    case 'technical-bias-risk':
      return 'Combines representativeness, inaccuracy, training-data scope, and methodology risk.';
    default:
      return `Calculated from ${score.source}.`;
  }
}

function getLiveReviewerCue(section: SectionId, answers: AssessmentAnswers, scores: ScoreCard[]) {
  const score = getSectionScore(section, scores);

  if (section === 'setup' && answers.description && !answers.impactedGroups) {
    return 'The description is started, but reviewers will still look for a plain-language account of who or what may be affected.';
  }
  if (section === 'impact' && score?.value && score.value !== 'incomplete') {
    return `Impact risk is currently ${getRiskTone(score.value).label}. Reviewers will expect evidence for both scope and direction.`;
  }
  if (section === 'data-use' && answers.dataConsistency === 'unknown') {
    return 'Unknown collection context is a governance issue. Capture the follow-up needed before treating this use as compatible.';
  }
  if (section === 'accountability' && answers.automation === 'algorithmic') {
    return 'Algorithmically determined decisions need especially clear challenge, audit, and human-oversight paths.';
  }
  if (section === 'third-party' && answers.thirdPartyReviewed && answers.thirdPartyControls.length < 3) {
    return 'Few verified controls are present. Procurement reviewers will expect contract, monitoring, or rebuild-path evidence.';
  }
  if (section === 'historic-bias' && answers.historicBias === 'high') {
    return 'A high historic-bias rating should be paired with source history, affected communities, and mitigation rationale.';
  }
  if (section === 'technical-bias' && ['high', 'extreme'].includes(score?.value ?? '')) {
    return 'Technical-bias risk is elevated. Add evidence for validation, representativeness, and monitoring before review.';
  }
  if (section === 'mitigations') {
    return 'A mitigation is not review-ready until its status, owner or rationale, and timing are clear.';
  }
  if (section === 'review' && !isReviewReady(answers, scores)) {
    return 'The report still has blockers. Resolve incomplete scoring, mitigation actions, and sign-off before final export.';
  }

  return null;
}

function getLensGuidance(section: SectionId) {
  const guidance: Record<SectionId, { body: string; prompt: string }> = {
    setup: {
      body: 'Create a plain-language project record that a reviewer can understand without technical context.',
      prompt: 'Can someone outside the project explain who may be affected?',
    },
    impact: {
      body: 'Assess who benefits, who may be burdened, and how broad or severe the impact could be.',
      prompt: 'Have you named both benefits and burdens before scoring direction?',
    },
    'data-use': {
      body: 'Separate formal data-use compatibility from public legitimacy and resident trust concerns.',
      prompt: 'Would data subjects be surprised by this use?',
    },
    accountability: {
      body: 'Check whether people can understand, audit, challenge, and correct algorithm-supported decisions.',
      prompt: 'Could a resident challenge or understand a decision?',
    },
    'third-party': {
      body: 'Verify vendor or adapted-system controls before treating methodology risk as understood.',
      prompt: 'Can the agency verify how the method behaves?',
    },
    'historic-bias': {
      body: 'Identify historical, social, policy, or collection contexts that could shape data and outcomes.',
      prompt: 'What historical context shaped the source data?',
    },
    'technical-bias': {
      body: 'Evaluate representativeness, accuracy, training context, and methodology as technical risk inputs.',
      prompt: 'Does the data support the population and decision context?',
    },
    mitigations: {
      body: 'Convert triggered recommendations into an accountable action plan before launch.',
      prompt: 'Which mitigation is required before implementation?',
    },
    review: {
      body: 'Prepare a defensible assessment record for leadership review, export, and future audit.',
      prompt: 'What remains unresolved or undocumented?',
    },
  };

  return guidance[section];
}

function getReviewerBlockers(section: SectionId, answers: AssessmentAnswers, scores: ScoreCard[]) {
  if (section === 'setup') {
    return [
      answers.projectName ? null : 'Project name is missing.',
      answers.agency ? null : 'Agency or accountable team is missing.',
      answers.description ? null : 'Plain-language description is missing.',
      answers.impactedGroups ? null : 'Affected people, places, or things are missing.',
    ].filter((item): item is string => Boolean(item));
  }

  if (section === 'third-party' && !answers.thirdPartyReviewed) {
    return ['Confirm that third-party controls have been reviewed, even when no controls apply.'];
  }

  if (section === 'mitigations') {
    const mitigations = recommendMitigations(scores);
    return mitigations
      .filter((mitigation) => !isMitigationActionComplete(answers.mitigationActions[String(mitigation.id)]))
      .slice(0, 3)
      .map((mitigation) => `${mitigation.title} is not review-ready.`);
  }

  if (section === 'review' && !isReviewReady(answers, scores)) {
    return ['Resolve incomplete sections, mitigation action details, and sign-off fields before final review.'];
  }

  const score = getSectionScore(section, scores);
  const needsEvidence =
    score &&
    ['significant', 'high', 'extreme', 'major-concerns'].includes(score.value) &&
    !answers.notes[section]?.trim();
  if (needsEvidence) {
    return ['Elevated risk needs evidence, rationale, or a follow-up owner before review.'];
  }
  if (score?.value === 'incomplete') return [`${sections.find((item) => item.id === section)?.label} is not scored yet.`];

  return [];
}
