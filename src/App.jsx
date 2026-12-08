import {
  AccessTimeRounded,
  AddRounded,
  ArrowForwardRounded,
  AutoAwesomeRounded,
  CheckCircleRounded,
  FolderOpenRounded,
  MoreHorizRounded,
  SearchRounded,
  TaskAltRounded,
  WbSunnyRounded,
} from '@mui/icons-material';
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  IconButton,
  LinearProgress,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';

const projects = [
  {
    title: 'Studio refresh',
    description: 'A little more room for big ideas.',
    image: '/placeholders/studio.svg',
    label: 'In progress',
    color: '#e9eaff',
    progress: 68,
    updated: 'Updated 2 hours ago',
  },
  {
    title: 'Weekend notes',
    description: 'Collecting thoughts and inspiration.',
    image: '/placeholders/notes.svg',
    label: 'Planning',
    color: '#e8f4ee',
    progress: 34,
    updated: 'Updated yesterday',
  },
  {
    title: 'Northstar launch',
    description: 'The next chapter starts here.',
    image: '/placeholders/launch.svg',
    label: 'In progress',
    color: '#fff0e8',
    progress: 82,
    updated: 'Updated Monday',
  },
];

function ProjectCard({ project }) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        overflow: 'hidden',
        border: '1px solid #eceef4',
        transition: 'transform 180ms ease, box-shadow 180ms ease',
        '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 12px 30px #25294a12' },
      }}
    >
      <Box
        component="img"
        src={project.image}
        alt={`${project.title} illustration`}
        sx={{ display: 'block', width: '100%', height: 164, objectFit: 'cover' }}
      />
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.2}>
          <Chip
            label={project.label}
            size="small"
            sx={{ bgcolor: project.color, color: '#4d5680', fontWeight: 600, fontSize: 11 }}
          />
          <IconButton size="small" aria-label={`More options for ${project.title}`}>
            <MoreHorizRounded fontSize="small" />
          </IconButton>
        </Stack>
        <Typography variant="h6" fontSize={17} fontWeight={700}>
          {project.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.4}>
          {project.description}
        </Typography>
        <Stack direction="row" justifyContent="space-between" mt={2.5} mb={0.8}>
          <Typography variant="caption" color="text.secondary">Progress</Typography>
          <Typography variant="caption" fontWeight={700}>{project.progress}%</Typography>
        </Stack>
        <LinearProgress
          variant="determinate"
          value={project.progress}
          sx={{
            height: 6,
            borderRadius: 4,
            bgcolor: '#eff0f6',
            '& .MuiLinearProgress-bar': { borderRadius: 4 },
          }}
        />
        <Stack direction="row" spacing={0.7} alignItems="center" mt={1.6}>
          <AccessTimeRounded sx={{ fontSize: 15, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">{project.updated}</Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default function App() {
  return (
    <Box minHeight="100vh" pb={6}>
      <AppBar
        position="static"
        color="inherit"
        elevation={0}
        sx={{ borderBottom: '1px solid #eceef4', bgcolor: '#ffffffd9' }}
      >
        <Toolbar disableGutters sx={{ minHeight: 72 }}>
          <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Stack direction="row" alignItems="center" spacing={1.1} sx={{ mr: { xs: 'auto', md: 2 } }}>
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: 2.2,
                  display: 'grid',
                  placeItems: 'center',
                  color: 'white',
                  bgcolor: 'primary.main',
                }}
              >
                <AutoAwesomeRounded sx={{ fontSize: 20 }} />
              </Box>
              <Typography fontWeight={800} letterSpacing={-0.5} fontSize={20}>orbit</Typography>
            </Stack>
            <Stack
              direction="row"
              spacing={3}
              sx={{ display: { xs: 'none', md: 'flex' }, mr: 'auto' }}
            >
              <Typography variant="body2" fontWeight={700} color="primary.main">Overview</Typography>
              <Typography variant="body2" color="text.secondary">My projects</Typography>
              <Typography variant="body2" color="text.secondary">Notes</Typography>
            </Stack>
            <IconButton aria-label="Search" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              <SearchRounded />
            </IconButton>
            <Avatar sx={{ width: 36, height: 36, bgcolor: '#f0d8c6', color: '#694d3e', fontSize: 14 }}>
              AJ
            </Avatar>
          </Container>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'stretch', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
          mb={3.5}
        >
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h4" fontWeight={800} letterSpacing={-1.2} fontSize={{ xs: 27, md: 34 }}>
                Good morning, Alex
              </Typography>
              <WbSunnyRounded aria-hidden="true" sx={{ color: '#f0b349', fontSize: { xs: 23, md: 27 } }} />
            </Stack>
            <Typography color="text.secondary" mt={0.7}>
              Here’s a little snapshot of what you’re working on.
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddRounded />}
            sx={{ px: 2.3, py: 1.15, borderRadius: 3, boxShadow: 'none', alignSelf: { xs: 'flex-start', sm: 'auto' } }}
          >
            New project
          </Button>
        </Stack>

        <Card
          elevation={0}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' },
            overflow: 'hidden',
            border: '1px solid #eceef4',
            mb: 5,
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 5 }, alignSelf: 'center' }}>
            <Chip
              icon={<AutoAwesomeRounded sx={{ fontSize: '16px !important' }} />}
              label="A fresh start"
              size="small"
              sx={{ bgcolor: '#f0f1ff', color: '#465fe9', fontWeight: 700, mb: 2 }}
            />
            <Typography variant="h4" fontWeight={800} letterSpacing={-1} lineHeight={1.12} maxWidth={420}>
              Make space for your best work.
            </Typography>
            <Typography color="text.secondary" lineHeight={1.7} mt={1.5} maxWidth={430}>
              Bring your plans, notes, and next big ideas together in one calm place.
            </Typography>
            <Button endIcon={<ArrowForwardRounded />} sx={{ mt: 2.5, px: 0 }}>
              Explore your workspace
            </Button>
          </CardContent>
          <Box
            component="img"
            src="/placeholders/hero.svg"
            alt="Colorful abstract workspace illustration"
            sx={{ width: '100%', height: { xs: 210, md: '100%' }, minHeight: 280, objectFit: 'cover' }}
          />
        </Card>

        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={2.2}>
          <Box>
            <Typography variant="h5" fontWeight={800} letterSpacing={-0.6}>Your projects</Typography>
            <Typography variant="body2" color="text.secondary" mt={0.4}>A few things in motion</Typography>
          </Box>
          <Button endIcon={<ArrowForwardRounded />} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
            View all
          </Button>
        </Stack>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2.2,
          }}
        >
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.3fr 0.7fr' },
            gap: 2.2,
            mt: 4,
          }}
        >
          <Card elevation={0} sx={{ border: '1px solid #eceef4' }}>
            <CardContent sx={{ p: 2.8 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <TaskAltRounded color="primary" />
                  <Typography fontWeight={750}>Today’s focus</Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">2 of 3 complete</Typography>
              </Stack>
              <Stack spacing={1.4}>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <CheckCircleRounded color="primary" fontSize="small" />
                  <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                    Sketch out the new landing page
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <CheckCircleRounded color="primary" fontSize="small" />
                  <Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                    Share the project moodboard
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1.2} alignItems="center">
                  <Box sx={{ width: 20, height: 20, border: '1.5px solid #c9cddd', borderRadius: '50%' }} />
                  <Typography variant="body2">Plan the next team catch-up</Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
          <Card elevation={0} sx={{ border: '1px solid #eceef4', bgcolor: '#f0f1ff' }}>
            <CardContent sx={{ p: 2.8 }}>
              <Stack direction="row" spacing={1.1} alignItems="center">
                <FolderOpenRounded color="primary" />
                <Typography fontWeight={750}>Need a hand?</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" lineHeight={1.65} mt={1.2}>
                Start with a simple template and make it your own.
              </Typography>
              <Button endIcon={<ArrowForwardRounded />} sx={{ mt: 1.2, px: 0 }}>
                Browse templates
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Container>
    </Box>
  );
}
