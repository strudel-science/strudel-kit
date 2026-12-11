import { Container, Stack, Title } from '@mantine/core';
import { Calendar } from '@mantine/dates';
import { AppLink } from '@/components/AppLink';
import { createFileRoute } from '@tanstack/react-router';
import classes from './monitor-activities.module.css';

export const Route = createFileRoute('/monitor-activities/calendar')({
  component: ActivityCalendar,
});

/**
 * Work in Progress:
 *
 * Page to see all activities by day in a calendar view in the monitor-activities Task Flow.
 */
function ActivityCalendar() {
  return (
    <Container size="md" className={classes.container}>
      <Stack gap="md">
        <Title order={1} size="h4">
          2023 Experiments (Work in Progress)
        </Title>
        {/* TODO: calendar visualization */}
        <Calendar static />
        <AppLink to="..">List</AppLink>
      </Stack>
    </Container>
  );
}
