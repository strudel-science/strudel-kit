import { Box } from '@mantine/core';
import { createFileRoute, Outlet } from '@tanstack/react-router';
import { useDataFromSource } from '@/hooks/useDataFromSource';
import { CompareDataProvider } from './-context/ContextProvider';

export const Route = createFileRoute('/compare-data')({
  component: CompareDataWrapper,
});

/**
 * Top-level wrapper for the compare-data Task Flow templates.
 * Inner pages are rendered inside the `<Outlet />` component
 */
function CompareDataWrapper() {
  // CUSTOMIZE: the data source for the main data table.
  const scenarios = useDataFromSource('dummy-data/scenarios.json');

  // CUSTOMIZE: the columns for the main data table
  const columns = [
    {
      accessorKey: 'name',
      header: 'Scenario Name',
      size: 200,
    },
    {
      accessorKey: 'description',
      header: 'Description',
      size: 200,
    },
    {
      accessorKey: 'analysis_type',
      header: 'Analysis Type',
      size: 200,
    },
    {
      accessorKey: 'volumetric_flow_rate',
      header: 'Volumetric Flow Rate',
      size: 200,
      isComparisonMetric: true,
    },
    {
      accessorKey: 'tss_concentration',
      header: 'TSS Concentration',
      size: 200,
      isComparisonMetric: true,
    },
    {
      accessorKey: 'cod_concentration',
      header: 'COD Concentration',
      size: 200,
      isComparisonMetric: true,
    },
    {
      accessorKey: 'tkn_concentration',
      header: 'TKN Concentration',
      size: 200,
      isComparisonMetric: true,
    },
    {
      accessorKey: 'acetic_acid_concentration',
      header: 'Acetic Acid Concentration',
      size: 200,
      isComparisonMetric: true,
    },
  ];

  return (
    <Box>
      <CompareDataProvider
        data={scenarios || []}
        columns={columns}
        // CUSTOMIZE: the unique identifier field in the data
        dataIdField="id"
      >
        <Outlet />
      </CompareDataProvider>
    </Box>
  );
}
