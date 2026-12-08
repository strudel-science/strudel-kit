import {
  Card,
  CardActionArea,
  CardContent,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import { createFileRoute, Link } from '@tanstack/react-router';

const BLOCKS = [
  {
    name: 'compare-data',
    title: 'Compare Data',
    description:
      'Select scenarios from a table and compare their metrics side by side.',
    to: '/compare-data',
  },
  {
    name: 'contribute-data',
    title: 'Contribute Data',
    description: 'Upload, validate, and review datasets for submission.',
    to: '/contribute-data',
  },
  {
    name: 'explore-data',
    title: 'Explore Data',
    description: 'Filter, search, preview, and inspect tabular datasets.',
    to: '/explore-data',
  },
  {
    name: 'monitor-activities',
    title: 'Monitor Activities',
    description: 'Track experiments in a table, calendar, and detail view.',
    to: '/monitor-activities',
  },
  {
    name: 'run-computation',
    title: 'Run Computation',
    description: 'Configure inputs, run simulations, and inspect results.',
    to: '/run-computation',
  },
  {
    name: 'search-data-repositories',
    title: 'Search Data Repositories',
    description: 'Search, filter, preview, and view dataset records.',
    to: '/search-data-repositories',
  },
] as const;

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        STRUDEL Task Flow Previews
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Select a task flow below to interactively preview its pages.
      </Typography>
      <Grid container spacing={3}>
        {BLOCKS.map((block) => (
          <Grid key={block.name} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea
                component={Link}
                to={block.to}
                sx={{ height: '100%', alignItems: 'flex-start' }}
              >
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {block.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {block.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
