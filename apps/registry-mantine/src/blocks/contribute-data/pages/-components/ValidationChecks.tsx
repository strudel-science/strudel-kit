import { Box, Group, Paper, Progress, Stack, Text, Title } from '@mantine/core';
import React from 'react';
import { useContributeData } from '../-context/ContextProvider';
import { LinearMeter } from '@/components/LinearMeter';
import classes from '../contribute-data.module.css';

/**
 * Panel to display information and status of validation checks in the contribute-data Task Flow.
 * This component is rendered as part of the `<ReviewDataset>` page.
 */
export const ValidationChecks: React.FC = () => {
  const { state } = useContributeData();

  return (
    <Paper shadow="none" className={classes.panelPadded}>
      <Stack gap="md">
        {/* CUSTOMIZE: the validation panel title */}
        <Title order={2} size="h4">
          Validation Checks
        </Title>
        {/* CUSTOMIZE: the validation panel description */}
        <Text>
          Running the dataset metadata and datafile against our standard set of
          metadata, data and congruency checks helps to validate the data and
          find potential issues with format or compatibility.
        </Text>
        <Text>
          These checks help to improve discoverability and reusability of your
          research data, and also fastens the process of verifying the data for
          the public release.
        </Text>
        <Text>
          We run checks to gauge the following aspects of uploaded dataset.
        </Text>
        {state.runningChecks && (
          <Box>
            <Stack gap="md" className={classes.validationStatus}>
              <Progress value={100} animated />
              <Text size="sm">Running validation checks</Text>
            </Stack>
          </Box>
        )}
        {!state.runningChecks && state.checksComplete && (
          <Box>
            <Stack gap="md" className={classes.validationStatus}>
              <LinearMeter value={90} />
              <Group gap="md">
                <Text size="sm" className={classes.passedText}>
                  Passed: 22 checks
                </Text>
                <Text size="sm" className={classes.warningText}>
                  Warning: 2 checks
                </Text>
              </Group>
            </Stack>
          </Box>
        )}
        <Box>
          <Group gap="md" align="center" justify="space-between">
            <Text fw={700}>Findability</Text>
            {!state.runningChecks && state.checksComplete && (
              <Box className={classes.meterContainer}>
                <LinearMeter value={100} />
              </Box>
            )}
          </Group>
          <Text>
            Occaecat commodo velit aliqua consectetur id tempor amet aliqua.
          </Text>
          {state.runningChecks && <Box>Test</Box>}
        </Box>
        <Box>
          <Group gap="md" align="center" justify="space-between">
            <Text fw={700}>Accessibility</Text>
            {!state.runningChecks && state.checksComplete && (
              <Box className={classes.meterContainer}>
                <LinearMeter value={100} />
              </Box>
            )}
          </Group>
          <Text>
            Et labore aliqua proident velit exercitation ullamco ad deserunt
            velit commodo aliquip esse consectetur.
          </Text>
        </Box>
        <Box>
          <Group gap="md" align="center" justify="space-between">
            <Text fw={700}>Interoperability</Text>
            {!state.runningChecks && state.checksComplete && (
              <Box className={classes.meterContainer}>
                <LinearMeter value={90} />
              </Box>
            )}
          </Group>
          <Text>
            Ex deserunt Lorem enim adipisicing dolor esse voluptate
            exercitation.
          </Text>
        </Box>
        <Box>
          <Group gap="md" align="center" justify="space-between">
            <Text fw={700}>Reusability</Text>
            {!state.runningChecks && state.checksComplete && (
              <Box className={classes.meterContainer}>
                <LinearMeter value={90} />
              </Box>
            )}
          </Group>
          <Text>
            Nulla sint amet ullamco laborum cillum cupidatat irure excepteur
            mollit ut amet.
          </Text>
        </Box>
      </Stack>
    </Paper>
  );
};
