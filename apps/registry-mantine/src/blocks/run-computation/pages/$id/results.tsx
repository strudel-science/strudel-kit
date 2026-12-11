import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Stepper,
  Text,
} from '@mantine/core';
import { ScientificDataGrid } from '@/components/ScientificDataGridv1';
import { createFileRoute } from '@tanstack/react-router';
import type { EChartsOption } from 'echarts';
import { useEffect, useMemo } from 'react';
import { AppLink } from '@/components/AppLink';
import { useRunComputation } from '../-context/ContextProvider';
import {
  setResultsBarChartData,
  setResultsLineChartData,
  setResultsTableData,
} from '../-context/actions';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { EChart } from '@/components/EChart';
import classes from '../run-computation.module.css';

export const Route = createFileRoute('/run-computation/$id/results')({
  component: ResultsPage,
});

/**
 * Results page to display after a computation completes in the run-computation Task Flow.
 * Displays a line chart, bar chart, and table of results from the computation.
 */
function ResultsPage() {
  const { state, dispatch } = useRunComputation();
  // CUSTOMIZE: results table data source
  const tableData = useDataFromSource('dummy-data/results_table.json');
  // CUSTOMIZE: results line chart data source
  const lineData = useDataFromSource('dummy-data/results_line_chart.json');
  // CUSTOMIZE: results bar chart data source
  const barData = useDataFromSource('dummy-data/results_bar_chart.json');

  /**
   * Set data for the results table when the data loads
   */
  useEffect(() => {
    if (!state.results.table.data || state.results.table.data.length === 0) {
      dispatch(setResultsTableData(tableData));
    }
  }, [tableData, state.results.table.data, dispatch]);

  /**
   * Set data for the results line chart when the data loads
   */
  useEffect(() => {
    if (lineData && state.results.lineChart.data.series.length === 0) {
      dispatch(setResultsLineChartData(lineData));
    }
  }, [lineData, state.results.lineChart.data, dispatch]);

  /**
   * Set data for the results bar chart when the data loads
   */
  useEffect(() => {
    if (barData && state.results.barChart.data.series.length === 0) {
      dispatch(setResultsBarChartData(barData));
    }
  }, [barData, state.results.barChart.data, dispatch]);

  const lineChartOption = useMemo<EChartsOption>(
    () => ({
      toolbox: {
        feature: {
          dataZoom: {},
          restore: {},
          saveAsImage: {},
        },
      },
      tooltip: {
        trigger: 'axis',
      },
      legend: {
        top: 8,
      },
      grid: {
        left: 48,
        right: 24,
        top: 48,
        bottom: 36,
      },
      xAxis: {
        type: 'category',
        data: state.results.lineChart.data.xAxis,
      },
      yAxis: {
        type: 'value',
      },
      series: state.results.lineChart.data.series,
    }),
    [state.results.lineChart.data]
  );

  const barChartOption = useMemo<EChartsOption>(
    () => ({
      toolbox: {
        feature: {
          dataZoom: {},
          restore: {},
          saveAsImage: {},
        },
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      legend: {
        top: 8,
      },
      grid: {
        left: 48,
        right: 24,
        top: 48,
        bottom: 36,
      },
      xAxis: {
        type: 'category',
        data: state.results.barChart.data.xAxis,
      },
      yAxis: {
        type: 'value',
        splitLine: {
          show: false,
        },
      },
      series: state.results.barChart.data.series,
    }),
    [state.results.barChart.data]
  );

  return (
    <Stack gap={0} className={classes.flexOne}>
      <Box className={classes.stepperBar}>
        <Stepper active={2} className={classes.stepper}>
          <Stepper.Step
            label={
              <AppLink
                to="/run-computation/$id/data-inputs"
                params={{ id: 'new' }}
                className={classes.stepLink}
              >
                Data Inputs
              </AppLink>
            }
          />
          <Stepper.Step
            label={
              <AppLink
                to="/run-computation/$id/settings"
                params={{ id: 'new' }}
                className={classes.stepLink}
              >
                Optimization Settings
              </AppLink>
            }
          />
          <Stepper.Step
            label={
              <AppLink
                to="/run-computation/$id/results"
                params={{ id: 'new' }}
                className={classes.stepLink}
              >
                Results
              </AppLink>
            }
          />
        </Stepper>
      </Box>
      <Box className={classes.bodyRow}>
        <Box component="ul" className={classes.sidebar}>
          <Text component="li" className={classes.sidebarTitle}>
            Categories
          </Text>
          <Text
            component="li"
            className={`${classes.sidebarItem} ${classes.sidebarItemActive}`}
          >
            Summary
          </Text>
          <Text component="li" className={classes.sidebarItem}>
            System Costing
          </Text>
          <Text component="li" className={classes.sidebarItem}>
            System Metrics
          </Text>
        </Box>
        <Box className={classes.mainContent}>
          <Container size="xl" className={classes.listContainer}>
            <Grid gap="xl">
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <Paper shadow="none" className={classes.chartPaper}>
                  <EChart option={lineChartOption} />
                </Paper>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <Paper shadow="none" className={classes.chartPaper}>
                  <EChart option={barChartOption} />
                </Paper>
              </Grid.Col>
              <Grid.Col span={12}>
                <Paper shadow="none">
                  <ScientificDataGrid
                    rows={state.results.table.data || []}
                    getRowId={(row) => row[state.results.table.dataIdField]}
                    columns={state.results.table.columns}
                    disableRowSelectionOnClick
                  />
                </Paper>
              </Grid.Col>
            </Grid>
          </Container>
        </Box>
      </Box>
      <Box className={classes.fixedFooterLeft}>
        <AppLink to="/run-computation/$id/settings" params={{ id: 'new' }}>
          {/* CUSTOMIZE: back to settings button */}
          <Button variant="filled">Back to Optimization Settings</Button>
        </AppLink>
      </Box>
    </Stack>
  );
}
