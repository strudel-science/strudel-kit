import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { MantineProvider } from '@mantine/core';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { routeTree } from '@/routeTree.gen';
import { theme } from '@/theme';

const MantineWrapper: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <MantineProvider theme={theme} defaultColorScheme="light">
    {children}
  </MantineProvider>
);

/**
 * Renders a React element inside a MantineProvider.
 */
export function renderWithMantine(
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return render(ui, { wrapper: MantineWrapper, ...options });
}

/**
 * Renders a React element inside a minimal TanStack Router memory router
 * and MantineProvider. Useful for components using AppLink or Mantine Dates.
 */
export function renderWithRouter(
  ui: React.ReactElement,
  initialPath = '/',
  options?: Omit<RenderOptions, 'wrapper'>
) {
  const rootRoute = createRootRoute({
    component: () => <MantineWrapper>{ui}</MantineWrapper>,
  });

  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });

  const catchAllRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '$',
    component: () => null,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, catchAllRoute]),
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return {
    router,
    ...render(<RouterProvider router={router} />, options),
  };
}

/**
 * Renders the full application router starting at a specific task flow route.
 */
export async function renderTaskFlow(initialPath: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  await router.load();

  return {
    router,
    ...render(
      <MantineWrapper>
        <RouterProvider router={router} />
      </MantineWrapper>
    ),
  };
}
