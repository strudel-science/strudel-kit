import { Box, Container, Paper, Stack, Text } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { PageHeader } from '@/components/PageHeader';
import { useDetailQuery } from '@/hooks/useDetailQuery';
import classes from './explore-data.module.css';

export const Route = createFileRoute('/explore-data/$id')({
  component: DataDetailPage,
});

/**
 * Detail view for a selected row from the `<DataExplorer>` in the explore-data Task Flow.
 */
function DataDetailPage() {
  const { id } = Route.useParams();

  // Define query for this page and fetch data item
  const { data } = useDetailQuery({
    // CUSTOMIZE: detail data source
    dataSource: 'dummy-data/exoplanets.csv',
    // CUSTOMIZE: detail data unique ID field
    dataIdField: 'Id',
    paramId: id,
    // CUSTOMIZE: query mode, 'client' or 'server'
    queryMode: 'client',
    staticParams: null,
  });

  const planetName = data ? String(data['Planet Name'] ?? '') : '';

  return (
    <Box>
      <PageHeader
        // CUSTOMIZE: page header field
        pageTitle={planetName}
        // CUSTOMIZE: breadcrumb title text
        breadcrumbTitle="Data Detail"
        className={classes.detailHeader}
      />
      <Container size="xl">
        <Stack gap="md">
          {/* CUSTOMIZE: detail page content */}
          <Paper shadow="none" className={classes.detailPaper}>
            <Stack gap="md">
              <Text fw={700}>Planet Name</Text>
              <Text>{planetName}</Text>
            </Stack>
          </Paper>
        </Stack>
      </Container>
    </Box>
  );
}
