import { IconEdit, IconTrash } from '@tabler/icons-react';
import {
  ActionIcon,
  Button,
  Group,
  Paper,
  Title,
} from '@mantine/core';
import React from 'react';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import classes from '../contribute-data.module.css';

// CUSTOMIZE: data for the files table
export const files = [
  {
    id: 0,
    filename: 'xx',
    type: 'csv',
    size: '213 MB',
    status: 'Uploading',
  },
  {
    id: 1,
    filename: 'xy',
    type: 'csv',
    size: '213 MB',
    status: 'Uploading',
  },
  {
    id: 2,
    filename: 'xs',
    type: 'csv',
    size: '213 MB',
    status: 'Uploading',
  },
  {
    id: 3,
    filename: 'xe',
    type: 'tsv',
    size: '2 GB',
    status: 'Uploaded',
  },
  {
    id: 4,
    filename: 'xz',
    type: 'txt',
    size: '15 MB',
    status: 'Uploaded',
  },
];

// CUSTOMIZE: columns for the files table
const columns: ScientificDataGridColDef[] = [
  {
    field: 'filename',
    headerName: 'File Name',
    width: 150,
  },
  {
    field: 'type',
    headerName: 'Type',
    width: 100,
  },
  {
    field: 'size',
    headerName: 'Size',
    width: 100,
  },
  {
    field: 'status',
    headerName: 'Status',
    width: 100,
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
 * Panel to display on the `<NewDataset>` page of the contribute-data Task Flow.
 * Shows a table with files that have been uploaded as part of the dataset.
 */
export const DataFilesPanel: React.FC = () => {
  return (
    <Paper shadow="none" className={classes.panelFullHeight}>
      <Group
        gap="md"
        align="center"
        justify="space-between"
        className={classes.panelHeader}
      >
        <Title order={2} size="h5">
          Dataset Files
        </Title>
        <Button variant="filled">Add Files</Button>
      </Group>
      <ScientificDataGrid
        rows={files}
        // CUSTOMIZE: data id field
        getRowId={(row) => row.id}
        columns={columns}
        disableRowSelectionOnClick
      />
    </Paper>
  );
};
