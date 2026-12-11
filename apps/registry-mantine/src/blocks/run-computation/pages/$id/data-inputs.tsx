import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Stepper,
  Text,
} from '@mantine/core';
import { useEffect } from 'react';
import { ScientificDataGrid } from '@/components/ScientificDataGridv1';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { useRunComputation } from '../-context/ContextProvider';
import { setInputsTableData } from '../-context/actions';
import { createFileRoute } from '@tanstack/react-router';
import { AppLink } from '@/components/AppLink';
import classes from '../run-computation.module.css';

export const Route = createFileRoute('/run-computation/$id/data-inputs')({
  component: DataInputsPage,
});

/**
 * Page to display input data after creating or selecting an item from
 * the `<ComputationsList>` page in the run-computation Task Flow.
 * Table columns are configured in `definitions.inputs.table.columns`
 */
function DataInputsPage() {
  const { state, dispatch } = useRunComputation();
  // CUSTOMIZE: inputs table data source
  const inputsData = useDataFromSource('dummy-data/inputs.json');

  /**
   * Set data for the inputs table when the data loads
   */
  useEffect(() => {
    if (!state.inputs.table.data || state.inputs.table.data.length === 0) {
      dispatch(setInputsTableData(inputsData));
    }
  }, [inputsData]);

  return (
    <Stack gap={0} className={classes.flexOne}>
      <Box className={classes.stepperBar}>
        <Stepper active={0} className={classes.stepper}>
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
            Input Units
          </Text>
          <Text component="li" className={classes.sidebarItem}>
            Input Streams
          </Text>
          <Text component="li" className={classes.sidebarItem}>
            Unit Costing
          </Text>
        </Box>
        <Box className={classes.mainContent}>
          <Container size="xl" className={classes.listContainer}>
            <Paper shadow="none">
              <ScientificDataGrid
                rows={state.inputs.table.data || []}
                getRowId={(row) => row[state.inputs.table.dataIdField]}
                columns={state.inputs.table.columns}
                disableRowSelectionOnClick
              />
            </Paper>
          </Container>
        </Box>
      </Box>
      <Box className={classes.fixedFooterRight}>
        <AppLink to="/run-computation/$id/settings" params={{ id: 'new' }}>
          <Button variant="filled" data-testid="rnc-settings-next-button">
            Continue to Optimization Settings
          </Button>
        </AppLink>
      </Box>
    </Stack>
  );
}
