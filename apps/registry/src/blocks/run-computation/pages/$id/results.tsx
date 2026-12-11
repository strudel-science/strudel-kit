import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { createFileRoute } from "@tanstack/react-router";
import type { EChartsOption } from "echarts";
import { useEffect, useMemo } from "react";
import { AppLink } from "@/components/AppLink";
import { useRunComputation } from "../-context/ContextProvider";
import {
  setResultsBarChartData,
  setResultsLineChartData,
  setResultsTableData,
} from "../-context/actions";
import { useDataFromSource } from "@/hooks/useDataFromSource";
import { EChart } from "@/components/EChart";

export const Route = createFileRoute("/run-computation/$id/results")({
  component: ResultsPage,
});

/**
 * Results page to display after a computation completes in the run-computation Task Flow.
 * Displays a line chart, bar chart, and table of results from the computation.
 */
function ResultsPage() {
  const { state, dispatch } = useRunComputation();
  // CUSTOMIZE: results table data source
  const tableData = useDataFromSource("dummy-data/results_table.json");
  // CUSTOMIZE: results line chart data source
  const lineData = useDataFromSource("dummy-data/results_line_chart.json");
  // CUSTOMIZE: results bar chart data source
  const barData = useDataFromSource("dummy-data/results_bar_chart.json");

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
        trigger: "axis",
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
        type: "category",
        data: state.results.lineChart.data.xAxis,
      },
      yAxis: {
        type: "value",
      },
      series: state.results.lineChart.data.series,
    }),
    [state.results.lineChart.data],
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
        trigger: "axis",
        axisPointer: {
          type: "shadow",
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
        type: "category",
        data: state.results.barChart.data.xAxis,
      },
      yAxis: {
        type: "value",
        splitLine: {
          show: false,
        },
      },
      series: state.results.barChart.data.series,
    }),
    [state.results.barChart.data],
  );

  return (
    <Stack spacing={0} flex={1}>
      <Box
        sx={{
          backgroundColor: "white",
          padding: 2,
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Stepper activeStep={2} sx={{ maxWidth: 850 }}>
          <Step key="Data Inputs">
            <StepLabel>
              <AppLink
                to="/run-computation/$id/data-inputs"
                params={{ id: "new" }}
                sx={{ color: "inherit", textDecoration: "none" }}
              >
                Data Inputs
              </AppLink>
            </StepLabel>
          </Step>
          <Step key="Optimization Settings">
            <StepLabel>
              <AppLink
                to="/run-computation/$id/settings"
                params={{ id: "new" }}
                sx={{ color: "inherit", textDecoration: "none" }}
              >
                Optimization Settings
              </AppLink>
            </StepLabel>
          </Step>
          <Step key="Results">
            <StepLabel>
              <AppLink
                to="/run-computation/$id/results"
                params={{ id: "new" }}
                sx={{ color: "inherit", textDecoration: "none" }}
              >
                Results
              </AppLink>
            </StepLabel>
          </Step>
        </Stepper>
      </Box>
      <Stack direction="row" spacing={0} flex={1}>
        <Stack
          component="ul"
          direction="column"
          spacing={0}
          sx={{
            backgroundColor: "white",
            listStyle: "none",
            margin: 0,
            padding: 4,
            width: 300,
          }}
        >
          <Typography
            component="li"
            fontWeight="bold"
            sx={{
              marginBottom: 2,
            }}
          >
            Categories
          </Typography>
          <Typography
            component="li"
            sx={{
              backgroundColor: "#D9EEFE",
              borderRight: "4px solid",
              borderColor: "primary.main",
              padding: "1rem 2rem",
              marginLeft: "-2rem !important",
              marginRight: "-2rem !important",
            }}
          >
            Summary
          </Typography>
          <Typography
            component="li"
            sx={{
              padding: "1rem 2rem",
              marginLeft: "-2rem !important",
              marginRight: "-2rem !important",
            }}
          >
            System Costing
          </Typography>
          <Typography
            component="li"
            sx={{
              padding: "1rem 2rem",
              marginLeft: "-2rem !important",
              marginRight: "-2rem !important",
            }}
          >
            System Metrics
          </Typography>
        </Stack>
        <Box flex={1}>
          <Container
            maxWidth="xl"
            sx={{
              mt: 4,
            }}
          >
            <Grid container spacing={4}>
              <Grid size={{ sm: 6 }}>
                <Paper elevation={0} sx={{ p: 2 }}>
                  <EChart option={lineChartOption} />
                </Paper>
              </Grid>
              <Grid size={{ sm: 6 }}>
                <Paper elevation={0} sx={{ p: 2 }}>
                  <EChart option={barChartOption} />
                </Paper>
              </Grid>
              <Grid size={{ xs: 12 }}>
                <Paper elevation={0}>
                  <DataGrid
                    rows={state.results.table.data || []}
                    getRowId={(row) => row[state.results.table.dataIdField]}
                    columns={state.results.table.columns}
                    disableColumnSelector
                    disableRowSelectionOnClick
                  />
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Stack>
      <Box
        sx={{
          backgroundColor: "white",
          borderTop: "1px solid",
          borderColor: "divider",
          bottom: 0,
          padding: 2,
          position: "fixed",
          width: "100%",
        }}
      >
        <AppLink to="/run-computation/$id/settings" params={{ id: "new" }}>
          {/* CUSTOMIZE: back to settings button */}
          <Button variant="contained">Back to Optimization Settings</Button>
        </AppLink>
      </Box>
    </Stack>
  );
}
