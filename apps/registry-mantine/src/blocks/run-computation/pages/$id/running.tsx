import {
  Box,
  Button,
  Container,
  Paper,
  Progress,
  Stack,
  Stepper,
  Text,
  Title,
} from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { AppLink } from '@/components/AppLink';
import classes from '../run-computation.module.css';

export const Route = createFileRoute('/run-computation/$id/running')({
  component: RunningComputationPage,
});

/**
 * Page to show while a computation is running and after it completes.
 * Continuing after completion, this page takes users to the `<Results>` page.
 */
function RunningComputationPage() {
  const [running, setRunning] = useState(true);

  /**
   * Simulate the time it takes to run the optimization
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      setRunning(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Stack gap={0} className={classes.flexOne}>
      <Box className={classes.stepperBar}>
        <Stepper active={1} className={classes.stepper}>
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
      <Container size="md" className={classes.settingsContainer}>
        <Paper shadow="none" className={classes.runningPaper}>
          {running && (
            <Stack gap="xl">
              <Title order={2} size="h4">
                {/* CUSTOMIZE: in progress title */}
                Running Optimization
              </Title>
              <Box>
                {/* CUSTOMIZE: in progress description */}
                <Text>This could take several minutes.</Text>
                <Text>
                  You may leave this page and return later. Your progress will
                  not be affected.
                </Text>
              </Box>
              <Progress
                value={100}
                animated
                className={classes.runningProgress}
              />
              <Text c="dimmed">Started 05/24/2023 12:32:33</Text>
            </Stack>
          )}
          {!running && (
            <Stack gap="xl">
              <Title order={2} size="h4">
                Complete
              </Title>
              <Box>
                <Text>Your results are ready to view.</Text>
              </Box>
              <AppLink to="/run-computation/$id/results" params={{ id: 'new' }}>
                <Button
                  variant="filled"
                  size="lg"
                  data-testid="rnc-results-button"
                >
                  Continue to Results
                </Button>
              </AppLink>
              <Text c="dimmed">
                Started 05/24/2023 9:32:33 AM, Ended 05/24/2023 11:47:03 AM
              </Text>
            </Stack>
          )}
        </Paper>
      </Container>
    </Stack>
  );
}
