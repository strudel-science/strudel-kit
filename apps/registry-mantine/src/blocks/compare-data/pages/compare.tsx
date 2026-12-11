import { IconArrowLeft } from '@tabler/icons-react';
import { Box, Button, Container, Group, Paper } from '@mantine/core';
import { useEffect } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { ScientificDataGrid } from '@/components/ScientificDataGridv1';
import { createFileRoute } from '@tanstack/react-router';
import { AppLink } from '@/components/AppLink';
import { setComparing } from './-context/actions';
import { useCompareData } from './-context/ContextProvider';
import classes from './compare-data.module.css';

export const Route = createFileRoute('/compare-data/compare')({
  component: ScenarioComparison,
});

/**
 * Comparison page for the compare-data Task Flow.
 * Displays a table with the selected items from `<ScenarioList>`
 * as the columns and the metrics as the rows.
 */
function ScenarioComparison() {
  const { state, dispatch } = useCompareData();

  /**
   * Set comparing to true whenever this page renders.
   * Set it back to false when the component is torn down.
   */
  useEffect(() => {
    dispatch(setComparing(true));
    return () => {
      dispatch(setComparing(false));
    };
  }, [dispatch]);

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
              <AppLink to="..">
                {/* CUSTOMIZE: the back button text */}
                <Button
                  variant="filled"
                  leftSection={<IconArrowLeft size={16} />}
                >
                  Back to scenarios
                </Button>
              </AppLink>
            </Box>
            <Box>
              <AppLink to="/compare-data/new">
                {/* CUSTOMIZE: the new button text */}
                <Button variant="filled">New scenario</Button>
              </AppLink>
            </Box>
          </Group>
        }
        className={classes.pageHeader}
      />
      <Container size="xl" className={classes.container}>
        <Paper shadow="none" className={classes.comparisonWrapper}>
          {state.comparing && (
            <ScientificDataGrid
              rows={state.comparisonData}
              getRowId={(row) => String(row.metric ?? '')}
              columns={state.comparisonColumns}
              disableRowSelectionOnClick
              withColumnBorders
            />
          )}
        </Paper>
      </Container>
    </Box>
  );
}
