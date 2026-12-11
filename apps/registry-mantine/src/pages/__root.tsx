import { Box, Button, Group, Text } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRootRoute, Link, Outlet } from '@tanstack/react-router';
import classes from './__root.module.css';

const queryClient = new QueryClient();

const BLOCK_LINKS = [
  { label: 'Compare Data', to: '/compare-data' },
  { label: 'Contribute Data', to: '/contribute-data' },
  { label: 'Explore Data', to: '/explore-data' },
  { label: 'Monitor Activities', to: '/monitor-activities' },
  { label: 'Run Computation', to: '/run-computation' },
  { label: 'Search Data Repositories', to: '/search-data-repositories' },
] as const;

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Box className={classes.shell}>
        <Box component="header" className={classes.header}>
          <Box className={classes.toolbar}>
            <Text component={Link} to="/" className={classes.brand}>
              STRUDEL Task Flows
            </Text>
            <Group gap={4} className={classes.navLinks}>
              {BLOCK_LINKS.map((item) => (
                <Button
                  key={item.to}
                  component={Link}
                  to={item.to}
                  size="compact-sm"
                  variant="subtle"
                  className={classes.navButton}
                >
                  {item.label}
                </Button>
              ))}
            </Group>
          </Box>
        </Box>
        <Box className={classes.content}>
          <Outlet />
        </Box>
      </Box>
    </QueryClientProvider>
  );
}
