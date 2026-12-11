import { IconEdit, IconTrash } from '@tabler/icons-react';
import {
  ActionIcon,
  Button,
  Container,
  Group,
  Paper,
  Stack,
  Title,
} from '@mantine/core';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import { createFileRoute } from '@tanstack/react-router';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { AppLink } from '@/components/AppLink';
import classes from './contribute-data.module.css';

export const Route = createFileRoute('/contribute-data/portal')({
  component: ContributorPortal,
});

// CUSTOMIZE: the columns for the uploads table
const columns: ScientificDataGridColDef[] = [
  {
    field: 'title',
    headerName: 'Dataset Title',
    width: 200,
  },
  {
    field: 'category',
    headerName: 'Category',
    width: 200,
  },
  {
    field: 'summary',
    headerName: 'Summary',
    width: 200,
  },
  {
    field: 'doi',
    headerName: 'DOI',
    width: 200,
  },
  {
    field: 'publication_date',
    headerName: 'Created Date',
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
        <ActionIcon variant="subtle" color="gray" aria-label="Edit">
          <IconEdit size={16} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" aria-label="Delete">
          <IconTrash size={16} />
        </ActionIcon>
      </Group>
    ),
    flex: 1,
  },
];

/**
 * Page to show a contributor's uploads in the contribute-data Task Flow.
 * Also allows users to start a new dataset which sends them to the `<NewDataset>` component.
 */
function ContributorPortal() {
  // CUSTOMIZE: the data source for the contributed datasets table
  const datasets = useDataFromSource('dummy-data/contributor_datasets.json');

  return (
    <Container size="xl" className={classes.portalContainer}>
      <Stack gap="md">
        <Group gap="md" justify="space-between" align="center">
          {/* CUSTOMIZE: the page title */}
          <Title order={1} size="h4">
            Your Dataset Uploads
          </Title>
          <AppLink to="/contribute-data/new">
            {/* CUSTOMIZE: the button for creating a new entry */}
            <Button variant="filled" data-testid="ctd-new-button">
              New Dataset
            </Button>
          </AppLink>
        </Group>
        <Paper shadow="none">
          <ScientificDataGrid
            rows={datasets || []}
            // CUSTOMIZE: the data ID field
            getRowId={(row) => row.id}
            columns={columns}
            disableRowSelectionOnClick
          />
        </Paper>
      </Stack>
    </Container>
  );
}
