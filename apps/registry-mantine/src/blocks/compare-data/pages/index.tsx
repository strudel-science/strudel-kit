import { Box, Button, Container, Group, Paper } from '@mantine/core';
import { PageHeader } from '@/components/PageHeader';
import { AppLink } from '@/components/AppLink';
import { createFileRoute } from '@tanstack/react-router';
import { useCompareData } from './-context/ContextProvider';
import { setSelectedRows } from './-context/actions';
import { ScientificDataGrid } from '@/components/ScientificDataGridv1';
import classes from './compare-data.module.css';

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
          <Group gap="md">
            <Box>
              {/* CUSTOMIZE: the compare button text */}
              {state.selectedRows.length < 2 && (
                <Button
                  variant="outline"
                  disabled
                  data-testid="cpd-compare-button"
                >
                  Compare scenarios
                </Button>
              )}
              {state.selectedRows.length > 1 && (
                <AppLink to="/compare-data/compare">
                  <Button variant="filled" data-testid="cpd-compare-button">
                    Compare scenarios ({state.selectedRows.length})
                  </Button>
                </AppLink>
              )}
            </Box>
            <Box>
              <AppLink to="/compare-data/new">
                {/* CUSTOMIZE: the new button text */}
                <Button variant="filled" data-testid="cpd-new-button">
                  New scenario
                </Button>
              </AppLink>
            </Box>
          </Group>
        }
        className={classes.pageHeader}
      />
      <Container size="xl" className={classes.container}>
        <Paper shadow="none">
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
            initialState={{
              pagination: { paginationModel: { page: 0, pageSize: 25 } },
            }}
            showQuickFilter
          />
        </Paper>
      </Container>
    </Box>
  );
}
