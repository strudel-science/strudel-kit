/* eslint-disable @typescript-eslint/no-explicit-any */
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import SortIcon from '@mui/icons-material/Sort';
import {
  Alert,
  Box,
  Button,
  Pagination,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import React, { useState } from 'react';
import { FilterConfig } from '@/lib/filters.types';
import { filterData } from '@/lib/filters.utils';
import { useListQuery } from '@/hooks/useListQuery';
import { DataListCard } from './DataListCard';
import { useFilters } from '@/components/FilterContext';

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
    setSearchTerm(evt.target.value);
  };

  const handlePageChange = (
    _event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);
  };

  return (
    <Paper elevation={0}>
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        sx={{
          padding: 2,
        }}
      >
        <Button startIcon={<FilterAltIcon />} onClick={onToggleFiltersPanel}>
          Filters
        </Button>
        <Button startIcon={<SortIcon />}>Sort</Button>
        <Box flex={1}>
          <TextField
            variant="outlined"
            label="Search"
            size="small"
            value={searchTerm}
            fullWidth
            onChange={handleSearch}
          />
        </Box>
      </Stack>
      <Stack
        spacing={2}
        direction="row"
        sx={{
          padding: 2,
        }}
      >
        {isPending && (
          <Box
            flex={1}
            sx={{
              padding: 2,
            }}
          >
            {indexedRows.map((row) => (
              <Skeleton key={row} height={100} />
            ))}
          </Box>
        )}
        {isError && (
          <Stack spacing={2} flex={1}>
            <Alert severity="error">{error?.message}</Alert>
          </Stack>
        )}
        {queryMode == 'client' && cards && cards.length > 0 && (
          <Stack spacing={2} flex={1}>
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
        {/* {queryMode == 'server' && cards && cards.length > 0 && (
          <Stack spacing={2} flex={1}>
            {cards?.map((item: any) => (
              <DataListCard
                key={item[taskflow.data.list.idField]}
                item={item}
                previewItem={previewItem}
                setPreviewItem={setPreviewItem}
              />
            ))}
          </Stack>
        )} */}
        {cards && cards.length === 0 && (
          <Stack spacing={2} flex={1}>
            <Typography>No data matches your search</Typography>
          </Stack>
        )}
        {!previewItem && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'neutral.dark',
              height: 700,
              width: 400,
            }}
          >
            <Typography>{'<Map>'}</Typography>
          </Box>
        )}
      </Stack>
      <Pagination
        count={Math.ceil(total / pageSize)}
        page={page}
        onChange={handlePageChange}
        sx={{
          padding: 2,
        }}
      />
    </Paper>
  );
};
