import { Container, Group, Paper, Stack, Title } from '@mantine/core';
import dayjs from 'dayjs';
import { useMemo } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';
import classes from './monitor-activities.module.css';

export const Route = createFileRoute('/monitor-activities/')({
  component: ActivityList,
});

// CUSTOMIZE: list view table columns
const columns: ScientificColumnDef<Record<string, unknown>>[] = [
  {
    accessorKey: 'experiment_name',
    header: 'Experiment Name',
    size: 200,
  },
  {
    accessorKey: 'start_time',
    header: 'Start Time',
    size: 200,
  },
  {
    accessorKey: 'end_time',
    header: 'End Time',
    size: 200,
  },
  {
    accessorKey: 'status',
    header: 'Status',
    size: 200,
  },
];

/**
 * List view of all activities in the monitor-activites Task Flow.
 */
function ActivityList() {
  // CUSTOMIZE: list view data source
  const experiments = useDataFromSource('dummy-data/experiments.json');
  const navigate = useNavigate();

  const sortedExperiments = useMemo(
    () =>
      [...(experiments ?? [])].sort((a, b) =>
        dayjs(b.start_time).isAfter(dayjs(a.start_time)) ? 1 : -1
      ),
    [experiments]
  );

  return (
    <Container size="xl" className={classes.container}>
      <Stack gap="md">
        <Group gap="md" justify="space-between" align="center">
          <Title order={1} size="h4">
            Experiments test
          </Title>
        </Group>
        <Paper shadow="none">
          <ScientificDataGridV2
            data={sortedExperiments}
            columns={columns}
            onRowClick={() => navigate({ to: '/monitor-activities/detail' })}
          />
        </Paper>
      </Stack>
    </Container>
  );
}
