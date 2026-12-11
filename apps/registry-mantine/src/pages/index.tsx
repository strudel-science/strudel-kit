import { Card, Container, SimpleGrid, Text, Title } from '@mantine/core';
import { createFileRoute, Link } from '@tanstack/react-router';
import classes from './index.module.css';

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
    <Container size="lg" className={classes.container}>
      <Title order={2} className={classes.heading}>
        STRUDEL Task Flow Previews
      </Title>
      <Text c="dimmed" className={classes.subtitle}>
        Select a task flow below to interactively preview its pages.
      </Text>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {BLOCKS.map((block) => (
          <Card
            key={block.name}
            component={Link}
            to={block.to}
            withBorder
            padding="lg"
            radius="sm"
            className={classes.card}
          >
            <Title order={4} mb="xs">
              {block.title}
            </Title>
            <Text size="sm" c="dimmed">
              {block.description}
            </Text>
          </Card>
        ))}
      </SimpleGrid>
    </Container>
  );
}
