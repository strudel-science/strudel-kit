import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { useState } from 'react';
import { NewScenarioModal } from './-components/NewScenarioModal';
import { useRunComputation } from './-context/ContextProvider';
import { createFileRoute } from '@tanstack/react-router';
import { ScientificDataGrid } from '@/components/ScientificDataGrid';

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
      <Container
        maxWidth="xl"
        sx={{
          mt: 4,
        }}
      >
        <Paper elevation={0}>
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{
              padding: 2,
            }}
          >
            <Box flex={1}>
              <Typography variant="h6" component="h1">
                {/* CUSTOMIZE: page title */}
                Scenario List
              </Typography>
              <Typography variant="subtitle1" component="p">
                {/* CUSTOMIZE: page description */}
                Scenarios represent a set of analysis inputs / parameters /
                settings and the results of that analysis.
              </Typography>
            </Box>
            {/* CUSTOMIZE: new scenario button */}
            <Button
              variant="contained"
              onClick={handleNewScenario}
              data-testid="rnc-new-button"
            >
              New Scenario
            </Button>
            <NewScenarioModal
              modalOpen={modalOpen}
              setModalOpen={setModalOpen}
            />
          </Stack>
          <ScientificDataGrid
            rows={state.list.table.data}
            getRowId={(row) => row[state.list.table.dataIdField]}
            columns={state.list.table.columns}
            disableColumnSelector
            disableRowSelectionOnClick
            sx={{
              border: 0,
            }}
          />
        </Paper>
      </Container>
    </Box>
  );
}
