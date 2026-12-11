/* eslint-disable @typescript-eslint/no-explicit-any */
import { AppLink } from "@/components/AppLink";
import { EChart } from "@/components/EChart";
import { LabelValueTable } from "@/components/LabelValueTable";
import { ScientificDataGrid } from "@/components/ScientificDataGrid";
import { useDataFromSource } from "@/hooks/useDataFromSource";
import AddIcon from "@mui/icons-material/Add";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  Box,
  Button,
  Container,
  Grid,
  IconButton,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { GridColDef, GridComparatorFn } from "@mui/x-data-grid";
import { createFileRoute } from "@tanstack/react-router";
import dayjs from "dayjs";
import { EChartsOption } from "echarts";
import { useMemo } from "react";

export const Route = createFileRoute("/monitor-activities/detail")({
  component: ActivityDetail,
});

const dateComparator: GridComparatorFn<string> = (v1, v2) => {
  return dayjs(v1).isAfter(dayjs(v2)) ? 1 : 0;
};

// CUSTOMIZE: events table columns
const columns: GridColDef[] = [
  {
    field: "event_type",
    headerName: "Event Type",
    width: 200,
  },
  {
    field: "event_time",
    headerName: "Event Time",
    sortComparator: dateComparator,
    width: 200,
  },
  {
    field: "confidence",
    headerName: "Confidence",
    type: "number",
    width: 200,
  },
];

/**
 * Detail view of the selected activity from `<ActivityList>` in monitor-activities Task Flow.
 * The two components are not currently hooked together.
 */
function ActivityDetail() {
  // CUSTOMIZE: detail data source
  const experiment = useDataFromSource("dummy-data/experiment_detail.json");

  const getNoteRows = (notes: any[]) => {
    return notes.map((note) => {
      note.label = note.created_time;
      note.value = note.content;
      return note;
    });
  };

  const lineChartOption = useMemo<EChartsOption>(
    () => ({
      tooltip: {
        trigger: "axis",
      },
      xAxis: {
        type: "category",
        data: experiment?.line_chart_data?.xAxis,
      },
      yAxis: {
        type: "value",
      },
      series: experiment?.line_chart_data?.series,
    }),
    [experiment],
  );

  return (
    <Container
      maxWidth="xl"
      sx={{
        marginBottom: 3,
        marginTop: 3,
      }}
    >
      <Stack spacing={2}>
        <Stack spacing={2} direction="row" alignItems="center">
          <AppLink to="..">
            <IconButton data-testid="mna-back-button">
              <ArrowBackIcon />
            </IconButton>
          </AppLink>
          <Typography variant="h6" component="h1">
            {/* CUSTOMIZE: title field */}
            {experiment?.experiment_name}
          </Typography>
        </Stack>
        <Box>
          <Grid container spacing={2}>
            <Grid size={{ md: 6 }}>
              <Paper elevation={0}>
                {experiment && (
                  <ScientificDataGrid
                    rows={experiment.events}
                    // CUSTOMIZE: events data source unique ID field
                    getRowId={(row) => row.id}
                    columns={columns}
                    initialState={{
                      sorting: {
                        sortModel: [{ field: "event_time", sort: "desc" }],
                      },
                    }}
                    disableColumnSelector
                    disableRowSelectionOnClick
                  />
                )}
              </Paper>
            </Grid>
            <Grid size={{ md: 6 }}>
              <Stack spacing={2}>
                <Paper
                  elevation={0}
                  sx={{
                    padding: 2,
                  }}
                >
                  <Stack spacing={2}>
                    <Typography variant="h6" component="h2">
                      Notes
                    </Typography>
                    {experiment && (
                      <LabelValueTable
                        rows={getNoteRows(experiment.notes)}
                        labelWidth={200}
                      />
                    )}
                    <Box
                      sx={{
                        position: "relative",
                      }}
                    >
                      <TextField fullWidth multiline minRows={2} />
                      <Button
                        variant="contained"
                        endIcon={<AddIcon />}
                        sx={{
                          position: "absolute",
                          bottom: "0.5rem",
                          right: "0.5rem",
                        }}
                      >
                        Add
                      </Button>
                    </Box>
                  </Stack>
                </Paper>
                <Paper
                  elevation={0}
                  sx={{
                    padding: 2,
                  }}
                >
                  <EChart option={lineChartOption} />
                </Paper>
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Stack>
    </Container>
  );
}
