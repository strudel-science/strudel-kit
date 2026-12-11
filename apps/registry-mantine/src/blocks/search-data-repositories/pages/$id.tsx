/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconDownload, IconEye } from '@tabler/icons-react';
import {
  ActionIcon,
  Anchor,
  Box,
  Button,
  Container,
  Grid,
  Group,
  Paper,
  Stack,
  Tabs,
  Text,
  Title,
} from '@mantine/core';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from '@/components/ScientificDataGridv1';
import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { useDetailQuery } from '@/hooks/useDetailQuery';
import { createFileRoute } from '@tanstack/react-router';
import { LabelValueTable } from '@/components/LabelValueTable';
import classes from './search-data-repositories.module.css';

export const Route = createFileRoute('/search-data-repositories/$id')({
  component: DatasetDetail,
});

/**
 * Attached files data configured in-file for prototyping
 */
const attachedFilesColumns: ScientificDataGridColDef[] = [
  {
    field: 'file_name',
    headerName: 'File Name',
    flex: 1,
  },
  {
    field: 'description',
    headerName: 'Description',
    flex: 1,
  },
  {
    field: 'file_size',
    headerName: 'Size',
    width: 150,
  },
  {
    field: 'actions',
    headerName: '',
    type: 'actions',
    renderCell: () => (
      <Group gap="xs" wrap="nowrap">
        <ActionIcon variant="subtle" color="gray" aria-label="Download">
          <IconDownload size={16} />
        </ActionIcon>
        <ActionIcon variant="subtle" color="gray" aria-label="View">
          <IconEye size={16} />
        </ActionIcon>
      </Group>
    ),
    flex: 1,
  },
];

/**
 * Detail page for a particular dataset. This is accessed by clicking on a
 * card title or the link in the `<PreviewPanel>`.
 */
function DatasetDetail() {
  const { id } = Route.useParams();
  const { data: rawData } = useDetailQuery({
    // CUSTOMIZE: the detail page data source
    dataSource: 'dummy-data/datasets.json',
    // CUSTOMIZE: the unique ID field for the detail page data source
    dataIdField: 'id',
    paramId: id,
    // CUSTOMIZE: the query mode (client or server)
    queryMode: 'client',
    staticParams: null,
  });
  const data = rawData as Record<string, any> | undefined;
  const datasetTitle = data ? (data.title as string) : 'Not Found';
  const [dataTabsValue, setDataTabsValue] = React.useState<string | null>('1');

  return (
    <Box>
      <PageHeader
        pageTitle={datasetTitle}
        breadcrumbTitle="Dataset Detail"
        className={classes.detailHeader}
      />
      <Container size="xl">
        <Grid gap="md">
          {data && (
            <>
              <Grid.Col span={{ base: 12, md: 8 }}>
                <Paper shadow="none" className={classes.detailCard}>
                  <Stack gap="md">
                    <Group gap="md" align="flex-start">
                      <Box>
                        <Title order={2} size="h4" mb="xs">
                          Dates
                        </Title>
                        <LabelValueTable
                          rows={[
                            {
                              label: 'Publication',
                              value: data.publication_date,
                            },
                            { label: 'Start Date', value: data.start_date },
                            { label: 'End Date', value: data.end_date },
                          ]}
                        />
                      </Box>
                      <Box className={classes.flexOne}>
                        <Title order={2} size="h4" mb="xs">
                          Citation
                        </Title>
                        <Text>{data.citation}</Text>
                      </Box>
                    </Group>
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Summary
                      </Title>
                      <Text>{data.summary}</Text>
                    </Box>
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Purpose
                      </Title>
                      <Text>{data.purpose}</Text>
                    </Box>
                  </Stack>
                </Paper>
                <Paper shadow="none">
                  <Tabs value={dataTabsValue} onChange={setDataTabsValue}>
                    <Tabs.List>
                      <Tabs.Tab value="1">Data Files</Tabs.Tab>
                      <Tabs.Tab value="2">Data Types</Tabs.Tab>
                      <Tabs.Tab value="3">Metadata</Tabs.Tab>
                    </Tabs.List>
                    <Tabs.Panel value="1" className={classes.tabPanel}>
                      <Stack gap="md">
                        <Group justify="flex-end">
                          <Button variant="filled">Download all files</Button>
                        </Group>
                        <ScientificDataGrid
                          rows={data.attached_files || []}
                          getRowId={(row) => row.file_id}
                          columns={attachedFilesColumns}
                          disableRowSelectionOnClick
                          className={classes.borderlessGrid}
                        />
                      </Stack>
                    </Tabs.Panel>
                    <Tabs.Panel value="2" className={classes.tabPanel}>
                      Tab Two Content
                    </Tabs.Panel>
                    <Tabs.Panel value="3" className={classes.tabPanel}>
                      Tab Three Content
                    </Tabs.Panel>
                  </Tabs>
                </Paper>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 4 }}>
                <Paper shadow="none" className={classes.detailSideCard}>
                  <Stack gap="md">
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Map
                      </Title>
                      <Box className={classes.detailMapPlaceholder}>
                        <Text>{'<Map>'}</Text>
                      </Box>
                    </Box>
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Tags
                      </Title>
                      {data.tags.map((tag: string, i: number) =>
                        i < data.tags.length - 1 ? (
                          <Text
                            key={tag}
                            component="span"
                            className={classes.tagItem}
                          >
                            {tag},
                          </Text>
                        ) : (
                          <Text
                            key={tag}
                            component="span"
                            className={classes.tagItemLast}
                          >
                            {tag}
                          </Text>
                        )
                      )}
                    </Box>
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Communities
                      </Title>
                      <ul>
                        {data.communities.map((community: any) => (
                          <li key={community.title}>
                            <Anchor href={community.url} target="_blank">
                              {community.title}
                            </Anchor>
                          </li>
                        ))}
                      </ul>
                    </Box>
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Associated Projects
                      </Title>
                      <ul>
                        {data.associated_projects.map((project: any) => (
                          <li key={project.title}>
                            <Anchor href={project.url} target="_blank">
                              {project.title}
                            </Anchor>
                          </li>
                        ))}
                      </ul>
                    </Box>
                    <Box>
                      <Title order={2} size="h4" mb="xs">
                        Contacts
                      </Title>
                      <LabelValueTable
                        rows={[
                          {
                            label: 'Point of Contact',
                            value: data.point_of_contact,
                          },
                          { label: 'Originator', value: data.originator },
                          {
                            label: 'Metadata Contact',
                            value: data.metadata_contact,
                          },
                          { label: 'Publisher', value: data.publisher },
                          { label: 'Distributor', value: data.distributor },
                          {
                            label: 'USGS Mission Area',
                            value: data.usgs_mission_area,
                          },
                        ]}
                      />
                    </Box>
                  </Stack>
                </Paper>
              </Grid.Col>
            </>
          )}
          {!data && <Text>Could not find this dataset</Text>}
        </Grid>
      </Container>
    </Box>
  );
}
