/* eslint-disable @typescript-eslint/no-explicit-any */
import { AppLink } from '@/components/AppLink';
import { EChart } from '@/components/EChart';
import { LabelValueTable } from '@/components/LabelValueTable';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { IconArrowLeft, IconPlus } from '@tabler/icons-react';
import {
  ActionIcon,
  Box,
  Button,
  Container,
  Grid,
  Group,
  Paper,
  Stack,
  Textarea,
  Title,
} from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import dayjs from 'dayjs';
import { EChartsOption } from 'echarts';
import { useMemo } from 'react';
import classes from './monitor-activities.module.css';

export const Route = createFileRoute('/monitor-activities/detail')({
  component: ActivityDetail,
});

const dateComparator = (v1: string, v2: string) => {
  return dayjs(v1).isAfter(dayjs(v2)) ? 1 : -1;
};

// CUSTOMIZE: events table columns
const columns: ScientificDataGridColDef[] = [
  {
    field: 'event_type',
    headerName: 'Event Type',
    width: 200,
  },
  {
    field: 'event_time',
    headerName: 'Event Time',
    sortComparator: dateComparator,
    width: 200,
  },
  {
    field: 'confidence',
    headerName: 'Confidence',
    type: 'number',
    width: 200,
  },
];

/**
 * Detail view of the selected activity from `<ActivityList>` in monitor-activities Task Flow.
 * The two components are not currently hooked together.
 */
function ActivityDetail() {
  // CUSTOMIZE: detail data source
  const experiment = useDataFromSource('dummy-data/experiment_detail.json');

  const getNoteRows = (notes: any[]) => {
    return notes.map((note) => ({
      ...note,
      label: note.created_time,
      value: note.content,
    }));
  };

  const lineChartOption = useMemo<EChartsOption>(
    () => ({
      tooltip: {
        trigger: 'axis',
      },
      xAxis: {
        type: 'category',
        data: experiment?.line_chart_data?.xAxis,
      },
      yAxis: {
        type: 'value',
      },
      series: experiment?.line_chart_data?.series,
    }),
    [experiment]
  );

  return (
    <Container size="xl" className={classes.container}>
      <Stack gap="md">
        <Group gap="md" align="center">
          <AppLink to="..">
            <ActionIcon
              variant="subtle"
              color="dark"
              data-testid="mna-back-button"
              aria-label="Back to experiments"
            >
              <IconArrowLeft size={20} />
            </ActionIcon>
          </AppLink>
          <Title order={1} size="h4">
            {/* CUSTOMIZE: title field */}
            {experiment?.experiment_name}
          </Title>
        </Group>
        <Box>
          <Grid gap="md">
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Paper shadow="none">
                {experiment && (
                  <ScientificDataGrid
                    rows={experiment.events}
                    // CUSTOMIZE: events data source unique ID field
                    getRowId={(row) => row.id}
                    columns={columns}
                    initialState={{
                      sorting: {
                        sortModel: [{ field: 'event_time', sort: 'desc' }],
                      },
                    }}
                    disableRowSelectionOnClick
                  />
                )}
              </Paper>
            </Grid.Col>
            <Grid.Col span={{ base: 12, md: 6 }}>
              <Stack gap="md">
                <Paper shadow="none" className={classes.paperPadded}>
                  <Stack gap="md">
                    <Title order={2} size="h4">
                      Notes
                    </Title>
                    {experiment && (
                      <LabelValueTable
                        rows={getNoteRows(experiment.notes)}
                        labelWidth={200}
                      />
                    )}
                    <Box className={classes.noteInputWrapper}>
                      <Textarea minRows={2} autosize />
                      <Button
                        variant="filled"
                        size="compact-sm"
                        rightSection={<IconPlus size={14} />}
                        className={classes.addNoteButton}
                      >
                        Add
                      </Button>
                    </Box>
                  </Stack>
                </Paper>
                <Paper shadow="none" className={classes.paperPadded}>
                  <EChart option={lineChartOption} />
                </Paper>
              </Stack>
            </Grid.Col>
          </Grid>
        </Box>
      </Stack>
    </Container>
  );
}
