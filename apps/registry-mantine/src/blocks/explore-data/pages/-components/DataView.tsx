import {
  Alert,
  Box,
  Group,
  Pagination,
  Progress,
  Skeleton,
  Stack,
  Text,
} from '@mantine/core';
import React, { useMemo, useState } from 'react';
import { useFilters } from '@/components/FilterContext';
import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';
import { useListQuery } from '@/hooks/useListQuery';
import { FilterConfig } from '@/lib/filters.types';
import { filterData } from '@/lib/filters.utils';
import classes from '../explore-data.module.css';

// CUSTOMIZE: the table columns
const columns: ScientificColumnDef<Record<string, unknown>>[] = [
  {
    accessorKey: 'Planet Name',
    header: 'Planet Name',
    size: 200,
  },
  {
    accessorKey: 'Planet Host',
    header: 'Planet Host',
    size: 200,
  },
  {
    accessorKey: 'Discovery Method',
    header: 'Discovery Method',
    size: 200,
  },
  {
    accessorKey: 'Orbital Period Days',
    header: 'Orbital Period',
    units: 'days',
    type: 'number',
    size: 200,
  },
  {
    accessorKey: 'Mass',
    header: 'Mass',
    units: 'Earth Mass',
    type: 'number',
    size: 200,
  },
  {
    accessorKey: 'Eccentricity',
    header: 'Eccentricity',
    type: 'number',
    size: 200,
  },
];

interface DataViewProps {
  filterConfigs: FilterConfig[];
  searchTerm: string;
  setPreviewItem: React.Dispatch<
    React.SetStateAction<Record<string, unknown> | null>
  >;
}

/**
 * Query the data rows and render as an interactive table
 */
export const DataView: React.FC<DataViewProps> = ({
  filterConfigs,
  searchTerm,
  setPreviewItem,
}) => {
  const { activeFilters } = useFilters();
  const [page, setPage] = useState(0);
  const pageSize = 25;
  const offset = page * pageSize;
  // CUSTOMIZE: query mode, 'client' or 'server'
  const queryMode = 'client';
  const { isPending, isFetching, isError, data, error } = useListQuery({
    activeFilters,
    // CUSTOMIZE: the table data source
    dataSource: 'dummy-data/exoplanets.csv',
    filterConfigs,
    offset,
    page,
    pageSize,
    queryMode,
    staticParams: null,
  });

  const filteredData = useMemo(
    () => filterData(data ?? [], activeFilters, filterConfigs, searchTerm),
    [data, activeFilters, filterConfigs, searchTerm]
  );

  const pageCount = Math.max(1, Math.ceil(filteredData.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const pageRows = filteredData.slice(
    safePage * pageSize,
    (safePage + 1) * pageSize
  );
  const startRow = filteredData.length === 0 ? 0 : safePage * pageSize + 1;
  const endRow = Math.min(filteredData.length, (safePage + 1) * pageSize);

  // Show a loading skeleton while the initial query is pending
  if (isPending) {
    const emptyRows = new Array(pageSize).fill(null);
    const indexedRows = emptyRows.map((_, i) => i);
    return (
      <Box className={classes.skeletonBox}>
        <Stack gap="xs">
          {indexedRows.map((row) => (
            <Skeleton key={row} height={42} />
          ))}
        </Stack>
      </Box>
    );
  }

  // Show an error message if the query fails
  if (isError) {
    return <Alert color="red">{error?.message}</Alert>;
  }

  // Show the data when the query completes
  return (
    <>
      {isFetching && <Progress value={100} animated size="xs" />}
      <ScientificDataGridV2
        data={pageRows}
        columns={columns}
        onRowClick={setPreviewItem}
        className={classes.borderlessGrid}
      />
      <Group justify="space-between" align="center" p="sm">
        <Text size="xs" c="dimmed">
          {filteredData.length === 0
            ? '0 of 0'
            : `${startRow}–${endRow} of ${filteredData.length}`}
        </Text>
        <Pagination
          size="sm"
          total={pageCount}
          value={safePage + 1}
          onChange={(nextPage) => setPage(nextPage - 1)}
        />
      </Group>
    </>
  );
};
