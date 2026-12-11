import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { AppLink } from '@/components/AppLink';
import { MetadataPanel } from './-components/MetadataPanel';
import { DataFilesPanel } from './-components/DataFilesPanel';
import classes from './contribute-data.module.css';

export const Route = createFileRoute('/contribute-data/new')({
  component: NewDataset,
});

/**
 * Page for entering information about a new dataset in the contribute-data Task Flow.
 * Includes the `<MetadataPanel>` and `<DataFilesPanel>` for adding input data.
 */
function NewDataset() {
  return (
    <Container size="xl" className={classes.pageContainer}>
      <Stack gap="md">
        <Group gap="md" justify="space-between" align="flex-start">
          <Stack gap="md">
            {/* CUSTOMIZE: the new dataset page title */}
            <Title order={1} size="h4">
              Upload a new dataset
            </Title>
            {/* CUSTOMIZE: the new dataset page description */}
            <Text>
              Mention the data contribution steps in brief, and also major
              requirements if any. Also give links to detailed documentation of
              steps, requirements and guidelines. Link to documentation.
            </Text>
          </Stack>
          <Group gap="md">
            <Box>
              <AppLink to="/contribute-data/portal">
                <Button
                  variant="filled"
                  color="orange"
                  data-testid="ctd-cancel-button"
                >
                  Cancel
                </Button>
              </AppLink>
            </Box>
            <Box>
              <AppLink to="/contribute-data/review">
                <Button
                  variant="filled"
                  data-testid="ctd-save-button"
                  className={classes.nowrapButton}
                >
                  Save Dataset
                </Button>
              </AppLink>
            </Box>
          </Group>
        </Group>
        <Box>
          <Grid gap="md">
            <Grid.Col span={{ base: 12, lg: 7 }}>
              <MetadataPanel />
            </Grid.Col>
            <Grid.Col span={{ base: 12, lg: 5 }}>
              <DataFilesPanel />
            </Grid.Col>
          </Grid>
        </Box>
      </Stack>
    </Container>
  );
}
