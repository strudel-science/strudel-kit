import React from 'react';
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { DataGrid } from '@mui/x-data-grid';
import { AppLink } from '@/components/AppLink';
import { LabelValueTable } from '@/components/LabelValueTable';

/**
 * Placeholder columns for related data table
 */
const relatedColumns = [
  {
    field: 'id',
    headerName: 'ID',
    width: 50,
  },
  {
    field: 'attr1',
    headerName: 'Attribute 1',
    width: 100,
  },
  {
    field: 'attr2',
    headerName: 'Attribute 2',
    width: 100,
  },
  {
    field: 'attr3',
    headerName: 'Attribute 3',
    width: 100,
  },
];

/**
 * Placeholder rows for related data table
 */
const emptyRows = Array(25).fill(0);
const relatedRows = emptyRows.map((_, i) => {
  return { id: i, attr1: 'value', attr2: 'value', attr3: 'value' };
});

interface PreviewPanelProps {
  /**
   * Data for the selected row from the main table
   */
  previewItem: Record<string, unknown>;
  /**
   * Function to handle hiding
   */
  onClose: () => void;
}

/**
 * Panel to show extra information about a row in a separate panel
 * next to the `<DataTablePanel>`.
 */
export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  previewItem,
  onClose,
}) => {
  const itemId = String(previewItem.Id ?? '');
  const planetName = String(previewItem['Planet Name'] ?? '');

  return (
    <Paper
      elevation={0}
      sx={{
        height: '100%',
        padding: 2,
      }}
    >
      <Stack spacing={3}>
        <Stack spacing={1}>
          <Stack spacing={2} direction="row">
            <Typography variant="h6" component="h3" flex={1}>
              <AppLink to="/explore-data/$id" params={{ id: itemId }}>
                {planetName}
              </AppLink>
            </Typography>
            <IconButton size="small" onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Typography variant="body2">
            Row description, subtitle, or helper text.
          </Typography>
        </Stack>
        <Box>
          <Typography fontWeight="medium" mb={1}>
            Property Group 1
          </Typography>
          <LabelValueTable
            rows={[
              { label: 'Property 1', value: 'value' },
              { label: 'Property 2', value: 'value' },
              { label: 'Property 3', value: 'value' },
            ]}
          />
        </Box>
        <Box>
          <Typography fontWeight="medium" mb={1}>
            Property Group 2
          </Typography>
          <LabelValueTable
            rows={[
              { label: 'Property 4', value: 'value' },
              { label: 'Property 5', value: 'value' },
            ]}
          />
        </Box>
        <Box>
          <Typography fontWeight="medium" mb={1}>
            Related Data
          </Typography>
          <DataGrid
            rows={relatedRows}
            columns={relatedColumns}
            disableRowSelectionOnClick
            initialState={{
              pagination: { paginationModel: { pageSize: 5 } },
            }}
          />
        </Box>
        <Stack spacing={2} direction="row">
          <AppLink to="/explore-data/$id" params={{ id: itemId }}>
            <Button variant="contained">View details</Button>
          </AppLink>
          <Button variant="outlined">Export data</Button>
        </Stack>
      </Stack>
    </Paper>
  );
};
