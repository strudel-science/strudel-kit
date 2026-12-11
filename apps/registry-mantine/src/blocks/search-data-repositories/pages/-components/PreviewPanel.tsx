/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconX } from '@tabler/icons-react';
import {
  ActionIcon,
  Box,
  Button,
  Group,
  Paper,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import React from 'react';
import { AppLink } from '@/components/AppLink';
import { LabelValueTable } from '@/components/LabelValueTable';
import classes from '../search-data-repositories.module.css';

/**
 * Placeholder columns for attached files table
 */
const attachedFilesColumns: ScientificDataGridColDef[] = [
  {
    field: 'file_name',
    headerName: 'File Name',
    flex: 1,
  },
  {
    field: 'file_size',
    headerName: 'Size',
    type: 'number',
    width: 150,
  },
];

/**
 * Placeholder rows for attached files table
 */
const attachedFiles = [
  {
    file_name: 'file1.csv',
    file_size: '15 MB',
  },
  {
    file_name: 'file2.json',
    file_size: '117 MB',
  },
  {
    file_name: 'file3.json',
    file_size: '4 MB',
  },
];

interface PreviewPanelProps {
  /**
   * Data for the selected card from the main list
   */
  previewItem: any;
  /**
   * Function to handle hiding
   */
  onClose: () => void;
}

/**
 * Panel to show extra information about a card in a separate panel
 * next to the `<DataListPanel>`.
 */
export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  previewItem,
  onClose,
}) => {
  return (
    <Paper shadow="none" className={classes.previewPaper}>
      <Stack gap="lg">
        <Stack gap="xs">
          <Group gap="md" align="flex-start">
            <Title order={3} size="h4" className={classes.flexOne}>
              <AppLink
                to="/search-data-repositories/$id"
                params={{ id: previewItem.id }}
                underline="hover"
              >
                {previewItem.title}
              </AppLink>
            </Title>
            <ActionIcon
              size="sm"
              variant="subtle"
              color="gray"
              onClick={onClose}
              aria-label="Close preview"
            >
              <IconX size={16} />
            </ActionIcon>
          </Group>
          <Text size="sm">(Optional) Entity description or helper text.</Text>
        </Stack>
        <Box>
          <Text className={classes.sectionHeading}>Dates</Text>
          <LabelValueTable
            rows={[
              { label: 'Publication Date', value: '2019-01-01' },
              { label: 'Start Date', value: '2019-01-01' },
              { label: 'End Date', value: '2019-01-01' },
            ]}
          />
        </Box>
        <Box>
          <Text className={classes.sectionHeading}>Citation</Text>
          <Text>
            Labore proident do aute et esse adipisicing veniam eiusmod culpa
            pariatur sunt officia.
          </Text>
        </Box>
        {previewItem.summary && (
          <Box>
            <Text className={classes.sectionHeading}>Summary</Text>
            <Text>{previewItem.summary}</Text>
          </Box>
        )}
        {previewItem.tags && (
          <Box>
            <Text className={classes.sectionHeading}>Tags</Text>
            <Text>
              {previewItem.tags.map((tag: string, i: number) =>
                previewItem.tags && i < previewItem.tags.length - 1 ? (
                  <span key={`${tag}-${i}`}>{`${tag}, `}</span>
                ) : (
                  <span key={`${tag}-${i}`}>{tag}</span>
                )
              )}
            </Text>
          </Box>
        )}
        <Box>
          <Text className={classes.sectionHeading}>Attached Files</Text>
          <ScientificDataGrid
            getRowId={(row) => row.file_name}
            rows={attachedFiles}
            columns={attachedFilesColumns}
            disableRowSelectionOnClick
            initialState={{
              pagination: { paginationModel: { pageSize: 5 } },
            }}
          />
        </Box>
        <Group gap="md">
          <AppLink
            to="/search-data-repositories/$id"
            params={{ id: previewItem.id }}
          >
            <Button variant="filled">View datasets</Button>
          </AppLink>
          <Button variant="outline">Download files</Button>
        </Group>
      </Stack>
    </Paper>
  );
};
