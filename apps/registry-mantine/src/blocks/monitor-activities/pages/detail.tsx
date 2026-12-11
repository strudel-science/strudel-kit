/* eslint-disable @typescript-eslint/no-explicit-any */
import { AppLink } from '@/components/AppLink';
import { EChart } from '@/components/EChart';
import { LabelValueTable } from '@/components/LabelValueTable';
import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';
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

// CUSTOMIZE: events table columns
const columns: ScientificColumnDef<Record<string, unknown>>[] = [
  {
    accessorKey: 'event_type',
    header: 'Event Type',
    size: 200,
  },
  {
    accessorKey: 'event_time',
    header: 'Event Time',
    size: 200,
  },
  {
    accessorKey: 'confidence',
    header: 'Confidence',
    type: 'number',
    size: 200,
  },
];

/**
 * Detail view of the selected activity from `<ActivityList>` in monitor-activities Task Flow.
 * The two components are not currently hooked together.
 */
function ActivityDetail() {
  // CUSTOMIZE: detail data source
  const experiment = useDataFromSource('dummy-data/experiment_detail.json');

  const sortedEvents = useMemo(
    () =>
      [...(experiment?.events ?? [])].sort((a: any, b: any) =>
        dayjs(b.event_time).isAfter(dayjs(a.event_time)) ? 1 : -1
      ),
    [experiment]
  );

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
                  <ScientificDataGridV2 data={sortedEvents} columns={columns} />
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
