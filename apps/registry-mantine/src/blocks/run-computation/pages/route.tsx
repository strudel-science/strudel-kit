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
                  field: 'name',
                  headerName: 'Scenario Name',
                  width: 200,
                },
                {
                  field: 'analysisType',
                  headerName: 'Analysis Type',
                  width: 200,
                },
                {
                  field: 'createdDate',
                  headerName: 'Date Created',
                  width: 200,
                },
                {
                  field: 'status',
                  headerName: 'Status',
                  width: 200,
                },
                {
                  field: 'actions',
                  headerName: 'Actions',
                  type: 'actions',
                  renderCell: () => (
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
                  flex: 1,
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
                  field: 'name',
                  headerName: 'Unit Name',
                  width: 200,
                },
                {
                  field: 'unitType',
                  headerName: 'Unit Type',
                  width: 200,
                },
                {
                  field: 'constraints',
                  headerName: 'Constraints',
                  width: 200,
                },
                {
                  field: 'lowerBound',
                  headerName: 'Lower Bound',
                  width: 200,
                  type: 'number',
                },
                {
                  field: 'upperBound',
                  headerName: 'Upper Bound',
                  width: 200,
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
                  field: 'name',
                  headerName: 'Unit Name',
                  width: 200,
                },
                {
                  field: 'unitType',
                  headerName: 'Unit Type',
                  width: 200,
                },
                {
                  field: 'constraints',
                  headerName: 'Constraints',
                  width: 200,
                },
                {
                  field: 'lowerBound',
                  headerName: 'Lower Bound',
                  width: 200,
                  type: 'number',
                },
                {
                  field: 'upperBound',
                  headerName: 'Upper Bound',
                  width: 200,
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
