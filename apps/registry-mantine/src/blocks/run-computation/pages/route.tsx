import { IconCopy, IconEdit, IconTrash } from '@tabler/icons-react';
import { ActionIcon, Box, Group } from '@mantine/core';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { RunComputationProvider } from './-context/ContextProvider';
import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/run-computation')({
  component: RunComputationLayout,
});

/**
 * Top-level wrapper for the run-computation Task Flow templates.
 * Inner pages are rendered inside the `<Outlet />` component
 */
function RunComputationLayout() {
  // CUSTOMIZE: index page data source
  const listItems = useDataFromSource('dummy-data/list.json');

  return (
    <Box>
      <Box>
        <RunComputationProvider
          list={{
            table: {
              data: listItems,
              // CUSTOMIZE: index page data source unique ID field
              dataIdField: 'id',
              // CUSTOMIZE: index page columns
              columns: [
                {
                  accessorKey: 'name',
                  header: 'Scenario Name',
                  size: 200,
                },
                {
                  accessorKey: 'analysisType',
                  header: 'Analysis Type',
                  size: 200,
                },
                {
                  accessorKey: 'createdDate',
                  header: 'Date Created',
                  size: 200,
                },
                {
                  accessorKey: 'status',
                  header: 'Status',
                  size: 200,
                },
                {
                  id: 'actions',
                  header: 'Actions',
                  cell: () => (
                    <Group gap="xs" wrap="nowrap">
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        aria-label="Duplicate"
                      >
                        <IconCopy size={16} />
                      </ActionIcon>
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        aria-label="Edit"
                      >
                        <IconEdit size={16} />
                      </ActionIcon>
                      <ActionIcon
                        variant="subtle"
                        color="gray"
                        aria-label="Delete"
                      >
                        <IconTrash size={16} />
                      </ActionIcon>
                    </Group>
                  ),
                },
              ],
            },
          }}
          inputs={{
            table: {
              data: [],
              // CUSTOMIZE: inputs table unique ID field
              dataIdField: 'id',
              // CUSTOMIZE: inputs table columns
              columns: [
                {
                  accessorKey: 'name',
                  header: 'Unit Name',
                  size: 200,
                },
                {
                  accessorKey: 'unitType',
                  header: 'Unit Type',
                  size: 200,
                },
                {
                  accessorKey: 'constraints',
                  header: 'Constraints',
                  size: 200,
                },
                {
                  accessorKey: 'lowerBound',
                  header: 'Lower Bound',
                  size: 200,
                  type: 'number',
                },
                {
                  accessorKey: 'upperBound',
                  header: 'Upper Bound',
                  size: 200,
                  type: 'number',
                },
              ],
            },
          }}
          results={{
            table: {
              data: [],
              // CUSTOMIZE: results table unique ID field
              dataIdField: 'id',
              // CUSTOMIZE: results table columns
              columns: [
                {
                  accessorKey: 'name',
                  header: 'Unit Name',
                  size: 200,
                },
                {
                  accessorKey: 'unitType',
                  header: 'Unit Type',
                  size: 200,
                },
                {
                  accessorKey: 'constraints',
                  header: 'Constraints',
                  size: 200,
                },
                {
                  accessorKey: 'lowerBound',
                  header: 'Lower Bound',
                  size: 200,
                  type: 'number',
                },
                {
                  accessorKey: 'upperBound',
                  header: 'Upper Bound',
                  size: 200,
                  type: 'number',
                },
              ],
            },
          }}
        >
          <Outlet />
        </RunComputationProvider>
      </Box>
    </Box>
  );
}
