import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Select,
  Stack,
  Stepper,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useState } from 'react';
import { AppLink } from '@/components/AppLink';
import { createFileRoute } from '@tanstack/react-router';
import classes from '../run-computation.module.css';

export const Route = createFileRoute('/run-computation/$id/settings')({
  component: SettingsPage,
});

/**
 * Page to configure settings for a computational run.
 * Completing and submitting the form takes users to the
 * `<RunningComputation>` component.
 */
function SettingsPage() {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleAdvancedToggle = () => {
    setShowAdvanced(!showAdvanced);
  };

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
        <Paper shadow="none" className={classes.settingsPaper}>
          <Stack gap="md">
            <Title order={2} size="h4">
              {/* CUSTOMIZE: settings page title */}
              Optimization Settings
            </Title>
            <Grid gap="md" align="center">
              {/* CUSTOMIZE: settings form elements */}
              <Grid.Col span={{ base: 12, md: 3 }}>
                <Text>Solver</Text>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 9 }}>
                <Select
                  id="solver-select"
                  aria-label="Solver"
                  data={[
                    { value: '10', label: 'Solver 1' },
                    { value: '20', label: 'Solver 2' },
                    { value: '30', label: 'Solver 3' },
                  ]}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 3 }}>
                <Text>Objective</Text>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 9 }}>
                <Select
                  id="objective-select"
                  aria-label="Objective"
                  data={[
                    { value: '10', label: 'Objective 1' },
                    { value: '20', label: 'Objective 2' },
                    { value: '30', label: 'Objective 3' },
                  ]}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 3 }}>
                <Text>Time Constraints</Text>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 9 }}>
                <TextInput
                  id="time-constraints-field"
                  aria-label="Time Constraints"
                />
              </Grid.Col>
            </Grid>
            <Box>
              <Button variant="subtle" onClick={handleAdvancedToggle}>
                {showAdvanced ? 'Hide' : 'Show'} advanced settings
              </Button>
            </Box>
            {showAdvanced && (
              <Grid gap="md" align="center">
                <Grid.Col span={{ base: 12, md: 3 }}>
                  <Text>Another Setting</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                  <Select
                    id="another-select"
                    aria-label="Another Setting"
                    data={[
                      { value: '10', label: 'Another Setting 1' },
                      { value: '20', label: 'Another Setting 2' },
                      { value: '30', label: 'Another Setting 3' },
                    ]}
                  />
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 3 }}>
                  <Text>Another Setting</Text>
                </Grid.Col>
                <Grid.Col span={{ base: 12, md: 9 }}>
                  <Select
                    id="another-2-select"
                    aria-label="Another Setting 2"
                    data={[
                      { value: '10', label: 'Another Setting 1' },
                      { value: '20', label: 'Another Setting 2' },
                      { value: '30', label: 'Another Setting 3' },
                    ]}
                  />
                </Grid.Col>
              </Grid>
            )}
            <Box className={classes.modalActions}>
              <AppLink to="/run-computation/$id/running" params={{ id: 'new' }}>
                {/* CUSTOMIZE: run button */}
                <Button
                  variant="filled"
                  data-testid="rnc-run-button"
                  className={classes.runButton}
                >
                  Run Scenario
                </Button>
              </AppLink>
            </Box>
          </Stack>
        </Paper>
      </Container>
    </Stack>
  );
}
