/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Button, Container, Paper, Stack } from '@mui/material';
import { GridToolbar } from '@mui/x-data-grid';
import { PageHeader } from '@/components/PageHeader';
import { AppLink } from '@/components/AppLink';
import { createFileRoute } from '@tanstack/react-router';
import { useCompareData } from './-context/ContextProvider';
import { setSelectedRows } from './-context/actions';
import { ScientificDataGrid } from '@/components/ScientificDataGrid';

export const Route = createFileRoute('/compare-data/')({
  component: ScenarioList,
});

/**
 * List page to show comparable items in the compare-data Task Flow.
 * Items in this table are selectable and can be sent to the `<ScenarioComparison>`
 * page to be rendered in the comparison table.
 */
function ScenarioList() {
  const { state, dispatch } = useCompareData();

  return (
    <Box>
      <PageHeader
        // CUSTOMIZE: the title that displays at the top of the page
        pageTitle="Compare Data App"
        // CUSTOMIZE: the subtitle that displays underneath the title
        description="Description of this app section"
        actions={
          <Stack spacing={2} direction="row">
            <Box>
              {/* CUSTOMIZE: the compare button text */}
              {state.selectedRows.ids?.size < 2 && (
                <Button
                  variant="outlined"
                  disabled
                  data-testid="cpd-compare-button"
                >
                  Compare scenarios
                </Button>
              )}
              {state.selectedRows.ids?.size > 1 && (
                <AppLink to="/compare-data/compare">
                  <Button variant="contained" data-testid="cpd-compare-button">
                    Compare scenarios ({state.selectedRows.ids?.size})
                  </Button>
                </AppLink>
              )}
            </Box>
            <Box>
              <AppLink to="/compare-data/new">
                {/* CUSTOMIZE: the new button text */}
                <Button variant="contained" data-testid="cpd-new-button">
                  New scenario
                </Button>
              </AppLink>
            </Box>
          </Stack>
        }
        sx={{
          padding: 2,
          backgroundColor: 'white',
        }}
      />
      <Container
        maxWidth="xl"
        sx={{
          paddingTop: 2,
          paddingBottom: 2,
        }}
      >
        <Paper elevation={0}>
          <ScientificDataGrid
            rows={state.data}
            getRowId={(row) => row[state.dataIdField]}
            columns={state.columns}
            checkboxSelection
            rowSelectionModel={state.selectedRows}
            onRowSelectionModelChange={(rows) =>
              dispatch(setSelectedRows(rows))
            }
            disableRowSelectionOnClick
            disableDensitySelector
            disableColumnFilter
            paginationModel={{ page: 0, pageSize: 25 }}
            slots={{ toolbar: GridToolbar as any }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
              },
            }}
            sx={{
              '& .MuiDataGrid-toolbarContainer': {
                padding: 2,
                paddingBottom: 0,
              },
            }}
          />
        </Paper>
      </Container>
    </Box>
  );
}
