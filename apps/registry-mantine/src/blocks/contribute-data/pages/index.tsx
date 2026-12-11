import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { AppLink } from '@/components/AppLink';
import { LabelValueTable } from '@/components/LabelValueTable';
import classes from './contribute-data.module.css';

export const Route = createFileRoute('/contribute-data/')({
  component: Register,
});

/**
 * Initial page for registering as a contributor in the contribute-data Task Flow.
 * After submitting, users are directed to the `<ContributorPortal>`.
 */
function Register() {
  return (
    <Container size="md" className={classes.registerContainer}>
      <Paper shadow="none" className={classes.registerPaper}>
        <Stack gap="xl">
          {/* CUSTOMIZE: the registration page title */}
          <Title order={1} size="h4">
            Register as a data contributor
          </Title>
          <Box>
            <Text className={classes.sectionHeading}>Description</Text>
            {/* CUSTOMIZE: the registration page description */}
            <Stack gap="md">
              <Text>
                Explain data contribution process in brief, with links to proper
                documentation of steps, requirements and guidelines if any. Link
                to documentation
              </Text>
              <Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
              </Text>
            </Stack>
          </Box>
          <Box>
            <Text className={classes.sectionHeading}>Summary of Steps</Text>
            {/* CUSTOMIZE: the summary of registration steps */}
            <LabelValueTable
              rows={[
                {
                  label: 'Step 1',
                  value:
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed ',
                },
                {
                  label: 'Step 2',
                  value:
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed ',
                },
                {
                  label: 'Step 3',
                  value:
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed ',
                },
              ]}
            />
          </Box>
          <Box>
            <Text className={classes.formHeading}>Registration Form</Text>
            {/* CUSTOMIZE: the registration form inputs */}
            <Stack gap="md">
              <TextInput id="email" label="Email" />
              <TextInput id="first-name" label="First Name" />
              <TextInput id="last-name" label="Last Name" />
              <TextInput id="organization" label="Organization" />
              <TextInput id="project-title" label="Project Title" />
              <Textarea
                id="project-brief"
                label="Project Brief"
                minRows={4}
                autosize
              />
            </Stack>
          </Box>
          <Box>
            <AppLink to="/contribute-data/portal">
              <Button variant="filled" data-testid="ctd-submit-button">
                Submit Registration
              </Button>
            </AppLink>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
}
