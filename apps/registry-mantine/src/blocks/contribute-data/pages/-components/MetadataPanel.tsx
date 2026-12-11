import {
  Box,
  Group,
  List,
  Paper,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import React, { useState } from 'react';
import classes from '../contribute-data.module.css';

/**
 * Panel for entering metadata about the new dataset in the contribute-data Task Flow.
 * Data from this panel would then display in the <DatasetView> in the next step (not currently hooked together).
 */
export const MetadataPanel: React.FC = () => {
  const [category, setCategory] = useState<string | null>(null);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [endDate, setEndDate] = useState<string | null>(null);

  /**
   * Content to render on the page for this component
   */
  return (
    <Paper shadow="none">
      <Box className={classes.metadataHeader}>
        <Title order={2} size="h5">
          Metadata
        </Title>
      </Box>
      <Box className={classes.metadataBody}>
        <Box component="aside" className={classes.metadataAside}>
          {/* CUSTOMIZE: the metadata groups */}
          <List listStyleType="none" spacing="sm">
            <List.Item>Overview</List.Item>
            <List.Item>Dates</List.Item>
            <List.Item>Locations</List.Item>
            <List.Item>Methods</List.Item>
          </List>
        </Box>
        <Box className={classes.metadataContent}>
          <Stack gap="md">
            <Stack gap="lg" className={classes.metadataSection}>
              {/* CUSTOMIZE: the metdata fields */}
              <Text fw={700}>Overview</Text>
              <TextInput
                label="Dataset Title"
                description="A brief, meaningful title for dataset including topic, dates and location. Ex: Sapflow and Soil Moisture Raw sensor data. Jan 2023-Apr 2023. San Diego, CA."
              />
              <TextInput
                label="DOI"
                description="Digital object identifier for the dataset"
              />
              <Select
                label="Category"
                description="Select the category most closely associeted with your dataset."
                value={category}
                onChange={setCategory}
                data={['Fires', 'Floods', 'Groundwater']}
              />
              <Textarea
                label="Dataset Summary"
                description="Briefly describe the dataset."
                minRows={4}
                autosize
              />
            </Stack>
            <Stack gap="lg" className={classes.metadataSection}>
              <Text fw={700}>Dates</Text>
              <Group gap="md" grow>
                <DatePickerInput
                  value={startDate}
                  label="Start Date"
                  clearable
                  onChange={setStartDate}
                />
                <DatePickerInput
                  value={endDate}
                  label="End Date"
                  clearable
                  onChange={setEndDate}
                />
              </Group>
            </Stack>
            <Stack gap="lg">
              <Text fw={700}>Contacts</Text>
              <TextInput
                label="Point of Contact"
                description="Primary contact person for the dataset"
              />
              <TextInput
                label="Originator"
                description="Primary originators for the dataset"
              />
              <TextInput
                label="Metadata Contact"
                description="Contact person about metadata"
              />
              <TextInput
                label="Publisher"
                description="Organization responsible for publishing for the dataset"
              />
            </Stack>
          </Stack>
        </Box>
      </Box>
    </Paper>
  );
};
