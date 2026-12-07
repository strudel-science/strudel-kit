import React from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router';
import { routeTree } from '@/routeTree.gen';

/**
 * Renders a React element inside a minimal TanStack Router memory router
 * and MUI LocalizationProvider. Useful for components using AppLink or DatePicker.
 */
export function renderWithRouter(
  ui: React.ReactElement,
  initialPath = '/',
  options?: Omit<RenderOptions, 'wrapper'>
) {
  const rootRoute = createRootRoute({
    component: () => (
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        {ui}
      </LocalizationProvider>
    ),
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
    ...render(<RouterProvider router={router} />),
  };
}
