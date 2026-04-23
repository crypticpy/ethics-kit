import AssessmentIcon from '@mui/icons-material/Assessment';
import FactCheckIcon from '@mui/icons-material/FactCheck';
import MenuIcon from '@mui/icons-material/Menu';
import ShieldIcon from '@mui/icons-material/Shield';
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
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import AppBar from '@mui/material/AppBar';
import { useTheme } from '@mui/material/styles';
import { useEffect, useMemo, useState } from 'react';
import { AssessmentSection } from './components/AssessmentSection';
import { RiskChip } from './components/RiskChip';
import {
  type AssessmentAnswers,
  type SectionId,
  calculateScores,
  emptyAssessment,
  overallReadiness,
  recommendMitigations,
  riskLabel,
  sections,
} from './domain/toolkit';

const drawerWidth = 288;
const storageKey = 'ethics-toolkit-assessment-v1';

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
  const completedScores = scores.filter((score) => score.value !== 'incomplete').length;
  const currentIndex = sections.findIndex((section) => section.id === activeSection);
  const progress = Math.round((completedScores / scores.length) * 100);

  const setAnswer = <K extends keyof AssessmentAnswers>(key: K, value: AssessmentAnswers[K]) => {
    setAnswers((current) => ({ ...current, [key]: value }));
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
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'radial-gradient(circle at top left, rgba(184,111,24,0.18), transparent 34rem), linear-gradient(135deg, #f5f1e8 0%, #e7f0ef 100%)',
      }}
    >
      <AppBar color="primary" elevation={0} position="sticky">
        <Toolbar sx={{ gap: 2 }}>
          {!isDesktop && (
            <IconButton color="inherit" edge="start" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
          <ShieldIcon />
          <Box sx={{ flexGrow: 1 }}>
            <Typography fontWeight={700}>Ethics & Algorithms Toolkit</Typography>
            <Typography color="primary.light" variant="caption">
              Interactive risk assessment for public-sector AI and algorithms
            </Typography>
          </Box>
          <Chip color="secondary" label="Auto-saved locally" size="small" />
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex' }}>
        <NavigationDrawer
          activeSection={activeSection}
          onSelect={(id) => {
            setActiveSection(id);
            setDrawerOpen(false);
          }}
          open={isDesktop || drawerOpen}
          variant={isDesktop ? 'permanent' : 'temporary'}
          onClose={() => setDrawerOpen(false)}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            ml: { lg: `${drawerWidth}px` },
            px: { xs: 2, md: 4 },
            py: { xs: 3, md: 5 },
          }}
        >
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, xl: 8 }}>
              <Hero answers={answers} readiness={readiness} progress={progress} />

              <Box sx={{ mt: 3 }}>
                {activeSection === 'mitigations' ? (
                  <MitigationPlanner mitigations={mitigations} />
                ) : activeSection === 'review' ? (
                  <ReviewPanel report={report} />
                ) : (
                  <AssessmentSection
                    answers={answers}
                    next={goNext}
                    section={activeSection}
                    setAnswer={setAnswer}
                  />
                )}
              </Box>
            </Grid>

            <Grid size={{ xs: 12, xl: 4 }}>
              <Stack spacing={3} sx={{ position: { xl: 'sticky' }, top: { xl: 96 } }}>
                <Scoreboard scores={scores} />
                <GuidancePanel section={activeSection} />
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}

function NavigationDrawer({
  activeSection,
  open,
  variant,
  onClose,
  onSelect,
}: {
  activeSection: SectionId;
  open: boolean;
  variant: 'permanent' | 'temporary';
  onClose: () => void;
  onSelect: (id: SectionId) => void;
}) {
  return (
    <Drawer
      ModalProps={{ keepMounted: true }}
      onClose={onClose}
      open={open}
      sx={{
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          borderRight: '1px solid rgba(23,65,95,0.12)',
          bgcolor: 'background.paper',
        },
      }}
      variant={variant}
    >
      <Toolbar />
      <Box sx={{ p: 2 }}>
        <Typography color="text.secondary" fontWeight={700} variant="overline">
          Assessment flow
        </Typography>
        <List sx={{ mt: 1 }}>
          {sections.map((section) => (
            <ListItemButton
              key={section.id}
              onClick={() => onSelect(section.id)}
              selected={section.id === activeSection}
              sx={{ borderRadius: 3, mb: 0.5 }}
            >
              <ListItemText
                primary={section.label}
                secondary={section.eyebrow}
                primaryTypographyProps={{ fontWeight: 700 }}
              />
            </ListItemButton>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}

function Hero({
  answers,
  readiness,
  progress,
}: {
  answers: AssessmentAnswers;
  readiness: ReturnType<typeof overallReadiness>;
  progress: number;
}) {
  return (
    <Paper
      sx={{
        p: { xs: 3, md: 4 },
        overflow: 'hidden',
        position: 'relative',
        bgcolor: 'primary.dark',
        color: 'primary.contrastText',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 'auto -8rem -10rem auto',
          width: 280,
          height: 280,
          borderRadius: '50%',
          bgcolor: 'rgba(255,255,255,0.12)',
        }}
      />
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3} sx={{ position: 'relative' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography color="primary.light" fontWeight={700} variant="overline">
            Bloomberg Center for Government Excellence pilot
          </Typography>
          <Typography variant="h2">
            {answers.projectName || 'Assess algorithm risk before launch'}
          </Typography>
          <Typography sx={{ maxWidth: 760, mt: 1 }} variant="body1">
            {answers.description ||
              'Translate the GovEx worksheet into a guided, auditable risk profile and mitigation plan.'}
          </Typography>
        </Box>
        <Card sx={{ minWidth: { md: 260 }, bgcolor: 'rgba(255,252,244,0.95)' }}>
          <CardContent>
            <Stack spacing={1.5}>
              <Typography color="text.secondary" fontWeight={700} variant="overline">
                Readiness
              </Typography>
              <Typography color="primary.dark" variant="h5">
                {readiness.label}
              </Typography>
              <RiskChip value={readiness.value} />
              <Box>
                <Stack direction="row" justifyContent="space-between">
                  <Typography color="text.secondary" variant="caption">
                    Scoring progress
                  </Typography>
                  <Typography color="text.secondary" variant="caption">
                    {progress}%
                  </Typography>
                </Stack>
                <LinearProgress value={progress} variant="determinate" />
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Paper>
  );
}

function Scoreboard({ scores }: { scores: ReturnType<typeof calculateScores> }) {
  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" spacing={1} alignItems="center">
            <AssessmentIcon color="primary" />
            <Typography variant="h6">Live Risk Profile</Typography>
          </Stack>
          <Divider />
          {scores.map((score) => (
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
      </CardContent>
    </Card>
  );
}

function GuidancePanel({ section }: { section: SectionId }) {
  const guidance: Record<SectionId, { title: string; body: string }> = {
    setup: {
      title: 'Design principle',
      body: 'Context comes before scoring. A clear project description prevents teams from treating risk choices as abstract compliance boxes.',
    },
    impact: {
      title: 'Impact lens',
      body: 'Prompt users to consider primary, secondary, and unexpected impacts. Direction can be mixed, but the toolkit asks for an overall estimate.',
    },
    'data-use': {
      title: 'Data-use lens',
      body: 'Separate legal compatibility from public legitimacy. A data use can be technically defensible and still create reputation or trust risk.',
    },
    accountability: {
      title: 'Accountability lens',
      body: 'The riskiest combination is high automation with poor explainability or auditability. Those answers should trigger stronger oversight.',
    },
    'third-party': {
      title: 'Procurement lens',
      body: 'If a third-party system cannot be monitored, rebuilt, piloted, or explained, the methodology risk should remain high.',
    },
    'historic-bias': {
      title: 'Historic bias lens',
      body: 'The worksheet distinguishes societal and historical bias from technical data quality problems. Treat both as material.',
    },
    'technical-bias': {
      title: 'Technical bias lens',
      body: 'Representativeness, data quality, training-data scope, and methodology combine into the technical bias score.',
    },
    mitigations: {
      title: 'Mitigation traceability',
      body: 'Every recommendation should show which score triggered it. This makes the final plan easier to defend and review.',
    },
    review: {
      title: 'Export principle',
      body: 'The final output should be readable by leadership and structured enough to migrate into an audit system later.',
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
        </Stack>
      </CardContent>
    </Card>
  );
}

function MitigationPlanner({ mitigations }: { mitigations: ReturnType<typeof recommendMitigations> }) {
  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography color="secondary.main" fontWeight={700} variant="overline">
              Part 2
            </Typography>
            <Typography variant="h4">Recommended mitigation plan</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              Recommendations are deduplicated and grouped from the worksheet mappings. Each card keeps the triggering score visible.
            </Typography>
          </Box>
          <Divider />
          {mitigations.length === 0 ? (
            <Typography color="text.secondary">Complete assessment sections to generate mitigations.</Typography>
          ) : (
            <Grid container spacing={2}>
              {mitigations.map((mitigation) => (
                <Grid key={mitigation.id} size={{ xs: 12, md: 6 }}>
                  <Paper variant="outlined" sx={{ height: '100%', p: 2.5 }}>
                    <Stack spacing={1.5}>
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                        <Typography fontWeight={700}>Mitigation {mitigation.id}</Typography>
                        <Chip label={mitigation.theme} size="small" />
                      </Stack>
                      <Typography variant="h6">{mitigation.title}</Typography>
                      <Typography color="text.secondary" variant="body2">
                        {mitigation.detail}
                      </Typography>
                      <Divider />
                      <Typography color="text.secondary" variant="caption">
                        Triggered by: {mitigation.triggeredBy.join(', ')}
                      </Typography>
                    </Stack>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

function ReviewPanel({ report }: { report: unknown }) {
  const json = JSON.stringify(report, null, 2);

  return (
    <Card>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack spacing={3}>
          <Box>
            <Typography color="secondary.main" fontWeight={700} variant="overline">
              Review / export
            </Typography>
            <Typography variant="h4">Assessment record</Typography>
            <Typography color="text.secondary" sx={{ mt: 1 }}>
              This first implementation exposes the report as structured JSON. Later phases can add PDF export, sign-off workflow, and backend storage.
            </Typography>
          </Box>
          <Button
            onClick={() => navigator.clipboard.writeText(json)}
            sx={{ alignSelf: 'flex-start' }}
            variant="contained"
          >
            Copy JSON report
          </Button>
          <Paper
            component="pre"
            sx={{
              bgcolor: '#112532',
              color: '#f7f1e2',
              maxHeight: 560,
              overflow: 'auto',
              p: 2,
              whiteSpace: 'pre-wrap',
            }}
          >
            {json}
          </Paper>
        </Stack>
      </CardContent>
    </Card>
  );
}
