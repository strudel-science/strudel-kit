import {
  Alert,
  Box,
  Button,
  Collapse,
  Container,
  Grid,
  Group,
  Stack,
  Title,
} from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { DatasetView } from './-components/DatasetView';
import { ValidationChecks } from './-components/ValidationChecks';
import { useContributeData } from './-context/ContextProvider';
import { finishChecks, runChecks } from './-context/actions';
import { AppLink } from '@/components/AppLink';
import classes from './contribute-data.module.css';

export const Route = createFileRoute('/contribute-data/review')({
  component: ReviewDataset,
});

/**
 * Page to review a new dataset before submitting it in the contribute-data Task Flow.
 * Users can see read-only data in the `<DatasetView>`, go back to editing, or run checks
 * against their uploaded dataset and see validation in the `<ValidationChecks>` component.
 */
function ReviewDataset() {
  const [alertOpen, setAlertOpen] = useState(true);
  const { state, dispatch } = useContributeData();

  /**
   * Simulate the checks being run using an external service
   */
  const startRunChecks = () => {
    dispatch(runChecks());
    setTimeout(() => {
      dispatch(finishChecks());
    }, 5000);
  };

  /**
   * Content to render on the page for this component
   */
  return (
    <Box>
      <Collapse expanded={alertOpen}>
        <Alert
          color="green"
          withCloseButton
          closeButtonLabel="close"
          onClose={() => setAlertOpen(false)}
          radius={0}
          className={classes.alert}
        >
          Your dataset edits have been saved.
        </Alert>
      </Collapse>
      <Container size="xl" className={classes.pageContainer}>
        <Stack gap="md">
          <Group gap="md" justify="space-between" align="center">
            {/* CUSTOMIZE: the review page title */}
            <Title order={1} size="h4">
              Review your new dataset
            </Title>
            <Group gap="md">
              <Box>
                <AppLink to="/contribute-data/new">
                  <Button
                    variant="filled"
                    data-testid="ctd-edit-button"
                    className={classes.nowrapButton}
                  >
                    Edit Dataset
                  </Button>
                </AppLink>
              </Box>
              <Box>
                <Button
                  variant="filled"
                  onClick={() => startRunChecks()}
                  data-testid="ctd-checks-button"
                  className={classes.nowrapButton}
                >
                  Run Checks
                </Button>
              </Box>
              {state.checksComplete && (
                <Box>
                  <AppLink to="/contribute-data/portal">
                    <Button
                      variant="filled"
                      data-testid="ctd-publish-button"
                      className={classes.nowrapButton}
                    >
                      Publish Dataset
                    </Button>
                  </AppLink>
                </Box>
              )}
            </Group>
          </Group>
          <Box>
            <Grid gap="md">
              <Grid.Col span={{ base: 12, md: 8 }}>
                <DatasetView />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <ValidationChecks />
              </Grid.Col>
            </Grid>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
