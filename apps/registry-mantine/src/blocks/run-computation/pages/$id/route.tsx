import { IconChevronRight } from '@tabler/icons-react';
import { Box, Breadcrumbs, Group, Stack, Text } from '@mantine/core';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { AppLink } from '@/components/AppLink';
import classes from '../run-computation.module.css';

export const Route = createFileRoute('/run-computation/$id')({
  component: ComputationLayout,
});

/**
 * Wrapper component for the steps involved in a computational run.
 * This goes from `<DataInputs>` to `<Settings>` to `<RunningComputation>` to `<Results>`.
 * These inner steps are rendered by the `<Outlet>` component.
 */
function ComputationLayout() {
  return (
    <Stack gap={0} className={classes.computationLayout}>
      <Box className={classes.subHeader}>
        <Group gap="md" align="center" className={classes.flexOne}>
          <Breadcrumbs
            aria-label="breadcrumb"
            separator={<IconChevronRight size={16} />}
          >
            <AppLink
              underline="hover"
              to="/run-computation"
              data-testid="rnc-list-link"
            >
              {/* CUSTOMIZE: breadcrumb link */}
              Scenario List
            </AppLink>
            <Text size="sm">
              {/* CUSTOMIZE: breadcrumb label */}
              Optimization Scenario 1
            </Text>
          </Breadcrumbs>
        </Group>
      </Box>
      <Outlet />
    </Stack>
  );
}
