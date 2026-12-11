import {
  Box,
  Button,
  Container,
  Group,
  Paper,
  Text,
  Title,
} from '@mantine/core';
import { useState } from 'react';
import { NewScenarioModal } from './-components/NewScenarioModal';
import { useRunComputation } from './-context/ContextProvider';
import { createFileRoute } from '@tanstack/react-router';
import { ScientificDataGrid } from '@/components/ScientificDataGridv1';
import classes from './run-computation.module.css';

export const Route = createFileRoute('/run-computation/')({
  component: ListPage,
});

/**
 * List page for all compuation runs in the run-computation Task Flow.
 * Can open the `<NewScenarioModal>` from here and then proceed to the
 * `<DataInputs>` component for the next step.
 */
function ListPage() {
  const { state } = useRunComputation();
  const [modalOpen, setModalOpen] = useState(false);

  const handleNewScenario = () => {
    setModalOpen(true);
  };

  /**
   * Content to render on the page for this component
   */
  return (
    <Box>
      <Container size="xl" className={classes.listContainer}>
        <Paper shadow="none">
          <Group gap="md" align="center" className={classes.listHeader}>
            <Box className={classes.flexOne}>
              <Title order={1} size="h4">
                {/* CUSTOMIZE: page title */}
                Scenario List
              </Title>
              <Text>
                {/* CUSTOMIZE: page description */}
                Scenarios represent a set of analysis inputs / parameters /
                settings and the results of that analysis.
              </Text>
            </Box>
            {/* CUSTOMIZE: new scenario button */}
            <Button
              variant="filled"
              onClick={handleNewScenario}
              data-testid="rnc-new-button"
            >
              New Scenario
            </Button>
            <NewScenarioModal
              modalOpen={modalOpen}
              setModalOpen={setModalOpen}
            />
          </Group>
          <ScientificDataGrid
            rows={state.list.table.data || []}
            getRowId={(row) => row[state.list.table.dataIdField]}
            columns={state.list.table.columns}
            disableRowSelectionOnClick
            className={classes.borderlessGrid}
          />
        </Paper>
      </Container>
    </Box>
  );
}
