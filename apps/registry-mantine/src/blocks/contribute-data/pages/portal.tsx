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
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';
import { createFileRoute } from '@tanstack/react-router';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { AppLink } from '@/components/AppLink';
import classes from './contribute-data.module.css';

export const Route = createFileRoute('/contribute-data/portal')({
  component: ContributorPortal,
});

// CUSTOMIZE: the columns for the uploads table
const columns: ScientificColumnDef<Record<string, unknown>>[] = [
  {
    accessorKey: 'title',
    header: 'Dataset Title',
    size: 200,
  },
  {
    accessorKey: 'category',
    header: 'Category',
    size: 200,
  },
  {
    accessorKey: 'summary',
    header: 'Summary',
    size: 200,
  },
  {
    accessorKey: 'doi',
    header: 'DOI',
    size: 200,
  },
  {
    accessorKey: 'publication_date',
    header: 'Created Date',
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
        <ActionIcon variant="subtle" color="gray" aria-label="Edit">
          <IconEdit size={16} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" aria-label="Delete">
          <IconTrash size={16} />
        </ActionIcon>
      </Group>
    ),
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
          <ScientificDataGridV2 data={datasets || []} columns={columns} />
        </Paper>
      </Stack>
    </Container>
  );
}
