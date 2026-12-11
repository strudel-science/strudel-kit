/* eslint-disable @typescript-eslint/no-explicit-any */
import { IconArrowsSort, IconFilter } from '@tabler/icons-react';
import {
  Alert,
  Box,
  Button,
  Group,
  Pagination,
  Paper,
  Skeleton,
  Stack,
  Text,
  TextInput,
} from '@mantine/core';
import React, { useState } from 'react';
import { FilterConfig } from '@/lib/filters.types';
import { filterData } from '@/lib/filters.utils';
import { useListQuery } from '@/hooks/useListQuery';
import { DataListCard } from './DataListCard';
import { useFilters } from '@/components/FilterContext';
import classes from '../search-data-repositories.module.css';

interface DataListPanelProps {
  filterConfigs: FilterConfig[];
  onToggleFiltersPanel: () => any;
  previewItem: any;
  setPreviewItem: React.Dispatch<React.SetStateAction<any>>;
}

/**
 * Show a list of filterable `<DataListCard>` components based on the data source.
 * Cards are filterable by the inputs in `<FiltersPanel>` and clicking a card will
 * display the `<PreviewPanel>`.
 */
export const DataListPanel: React.FC<DataListPanelProps> = ({
  filterConfigs,
  onToggleFiltersPanel,
  previewItem,
  setPreviewItem,
}) => {
  const { activeFilters } = useFilters();
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const offset = (page - 1) * pageSize;
  // CUSTOMIZE: the query mode
  const queryMode: 'client' | 'server' = 'client';
  const { isPending, isError, data, error } = useListQuery({
    activeFilters,
    // CUSTOMIZE: the main data source
    dataSource: 'dummy-data/datasets.json',
    filterConfigs,
    offset,
    page,
    pageSize,
    queryMode,
    staticParams: null,
  });
  const cards = filterData(
    data ?? [],
    activeFilters,
    filterConfigs,
    searchTerm
  );
  const total = cards.length;
  const paginatedCards = cards.filter(
    (_, i) => i >= offset && i < offset + pageSize
  );
  const emptyRows = new Array(pageSize).fill(null);
  const indexedRows = emptyRows.map((_, i) => i);

  const handleSearch: React.ChangeEventHandler<HTMLInputElement> = (evt) => {
    setSearchTerm(evt.currentTarget.value);
  };

  return (
    <Paper shadow="none">
      <Group gap="md" align="center" className={classes.listToolbar}>
        <Button
          variant="subtle"
          leftSection={<IconFilter size={16} />}
          onClick={onToggleFiltersPanel}
        >
          Filters
        </Button>
        <Button variant="subtle" leftSection={<IconArrowsSort size={16} />}>
          Sort
        </Button>
        <Box className={classes.flexOne}>
          <TextInput
            aria-label="Search"
            placeholder="Search"
            size="sm"
            value={searchTerm}
            onChange={handleSearch}
          />
        </Box>
      </Group>
      <Box className={classes.listContent}>
        {isPending && (
          <Stack gap="sm" className={classes.skeletonBox}>
            {indexedRows.map((row) => (
              <Skeleton key={row} height={84} />
            ))}
          </Stack>
        )}
        {isError && (
          <Stack gap="md" className={classes.flexOne}>
            <Alert color="red">{error?.message}</Alert>
          </Stack>
        )}
        {queryMode == 'client' && cards && cards.length > 0 && (
          <Stack gap="md" className={classes.flexOne}>
            {paginatedCards?.map((item: any) => (
              <DataListCard
                key={item.id}
                item={item}
                previewItem={previewItem}
                setPreviewItem={setPreviewItem}
              />
            ))}
          </Stack>
        )}
        {cards && cards.length === 0 && (
          <Stack gap="md" className={classes.flexOne}>
            <Text>No data matches your search</Text>
          </Stack>
        )}
        {!previewItem && (
          <Box className={classes.mapPlaceholder}>
            <Text>{'<Map>'}</Text>
          </Box>
        )}
      </Box>
      <Pagination
        total={Math.max(1, Math.ceil(total / pageSize))}
        value={page}
        onChange={setPage}
        className={classes.pagination}
      />
    </Paper>
  );
};
