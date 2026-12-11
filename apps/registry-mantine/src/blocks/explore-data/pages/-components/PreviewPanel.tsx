import React from 'react';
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
import { IconX } from '@tabler/icons-react';
import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';
import { AppLink } from '@/components/AppLink';
import { LabelValueTable } from '@/components/LabelValueTable';
import classes from '../explore-data.module.css';

/**
 * Placeholder columns for related data table
 */
const relatedColumns: ScientificColumnDef<{
  id: number;
  attr1: string;
  attr2: string;
  attr3: string;
}>[] = [
  {
    accessorKey: 'id',
    header: 'ID',
    size: 50,
  },
  {
    accessorKey: 'attr1',
    header: 'Attribute 1',
    size: 100,
  },
  {
    accessorKey: 'attr2',
    header: 'Attribute 2',
    size: 100,
  },
  {
    accessorKey: 'attr3',
    header: 'Attribute 3',
    size: 100,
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
    <Paper shadow="none" className={classes.previewPaper}>
      <Stack gap="lg">
        <Stack gap="xs">
          <Group gap="md" align="flex-start">
            <Title order={3} size="h4" className={classes.previewTitle}>
              <AppLink to="/explore-data/$id" params={{ id: itemId }}>
                {planetName}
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
          <Text size="sm">Row description, subtitle, or helper text.</Text>
        </Stack>
        <Box>
          <Text className={classes.sectionHeading}>Property Group 1</Text>
          <LabelValueTable
            rows={[
              { label: 'Property 1', value: 'value' },
              { label: 'Property 2', value: 'value' },
              { label: 'Property 3', value: 'value' },
            ]}
          />
        </Box>
        <Box>
          <Text className={classes.sectionHeading}>Property Group 2</Text>
          <LabelValueTable
            rows={[
              { label: 'Property 4', value: 'value' },
              { label: 'Property 5', value: 'value' },
            ]}
          />
        </Box>
        <Box>
          <Text className={classes.sectionHeading}>Related Data</Text>
          <ScientificDataGridV2
            data={relatedRows.slice(0, 5)}
            columns={relatedColumns}
          />
        </Box>
        <Group gap="md">
          <AppLink to="/explore-data/$id" params={{ id: itemId }}>
            <Button variant="filled">View details</Button>
          </AppLink>
          <Button variant="outline">Export data</Button>
        </Group>
      </Stack>
    </Paper>
  );
};
