import { Container, Group, Paper, Stack, Title } from '@mantine/core';
import dayjs from 'dayjs';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import classes from './monitor-activities.module.css';

export const Route = createFileRoute('/monitor-activities/')({
  component: ActivityList,
});

const dateComparator = (v1: string, v2: string) => {
  return dayjs(v1).isAfter(dayjs(v2)) ? 1 : -1;
};

// CUSTOMIZE: list view table columns
const columns: ScientificDataGridColDef[] = [
  {
    field: 'experiment_name',
    headerName: 'Experiment Name',
    width: 200,
  },
  {
    field: 'start_time',
    headerName: 'Start Time',
    sortComparator: dateComparator,
    width: 200,
  },
  {
    field: 'end_time',
    headerName: 'End Time',
    width: 200,
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 200,
  },
];

/**
 * List view of all activities in the monitor-activites Task Flow.
 */
function ActivityList() {
  // CUSTOMIZE: list view data source
  const experiments = useDataFromSource('dummy-data/experiments.json');
  const navigate = useNavigate();

  return (
    <Container size="xl" className={classes.container}>
      <Stack gap="md">
        <Group gap="md" justify="space-between" align="center">
          <Title order={1} size="h4">
            Experiments test
          </Title>
        </Group>
        <Paper shadow="none">
          <ScientificDataGrid
            rows={experiments || []}
            // CUSTOMIZE: data source unique ID field
            getRowId={(row) => row.id}
            columns={columns}
            // CUSTOMIZE: initial sort field
            initialState={{
              sorting: {
                sortModel: [{ field: 'start_time', sort: 'desc' }],
              },
            }}
            onRowClick={() => navigate({ to: '/monitor-activities/detail' })}
            disableRowSelectionOnClick
          />
        </Paper>
      </Stack>
    </Container>
  );
}
