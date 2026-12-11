import { Box, Paper, Stack, Text, Title } from '@mantine/core';
import React from 'react';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import { files } from './DataFilesPanel';
import { LabelValueTable } from '@/components/LabelValueTable';
import classes from '../contribute-data.module.css';

// CUSTOMIZE: columns for the dataset files table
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
    flex: 1,
  },
];

/**
 * Panel to display data entered from the `<MetadataPanel>` and the `<DataFilesPanel>` from
 * the previous step in contribute-data (not currently hooked together).
 * This component is rendered as part of the `<ReviewDataset>` page.
 */
export const DatasetView: React.FC = () => {
  return (
    <Paper shadow="none" className={classes.panelPadded}>
      <Stack gap="md">
        {/* CUSTOMIZE: the dataset title */}
        <Title order={2} size="h4">
          My Dataset
        </Title>
        {/* CUSTOMIZE: the dataset description */}
        <Text>
          Laboris incididunt ullamco dolore ex. Non ad aute cillum excepteur.
          Quis exercitation duis quis ad. Laborum eiusmod incididunt magna dolor
          eiusmod cupidatat non veniam sit consequat anim esse. Dolore fugiat
          incididunt et qui dolore dolor. Ut aute dolore magna ea commodo
          ullamco velit in aliquip sunt id ea.
        </Text>
        {/* CUSTOMIZE: the dataset metadata */}
        <LabelValueTable
          rows={[
            {
              label: 'DOI',
              value: 'http://dx.doi.org/10.123432/NGT/XXXXXXX',
            },
            {
              label: 'Start Date',
              value: '1 January 2023',
            },
            {
              label: 'End Date',
              value: '1 November 2023',
            },
            {
              label: 'Category',
              value: 'Groundwater',
            },
          ]}
        />
        <Box>
          <Title order={3} size="h5" mb="xs">
            Dataset Files
          </Title>
          <ScientificDataGrid
            // CUSTOMIZE: the data source for the dataset files table
            rows={files}
            // CUSTOMIZE: the data id field
            getRowId={(row) => row.id}
            columns={columns}
            disableRowSelectionOnClick
          />
        </Box>
      </Stack>
    </Paper>
  );
};
