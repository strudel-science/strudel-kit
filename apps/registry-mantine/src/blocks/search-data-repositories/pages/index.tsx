/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Paper } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { DataListPanel } from './-components/DataListPanel';
import { PreviewPanel } from './-components/PreviewPanel';
import { FilterConfig } from '@/lib/filters.types';
import { FilterContext } from '@/components/FilterContext';
import { FiltersPanel } from '@/components/FiltersPanel';
import classes from './search-data-repositories.module.css';

export const Route = createFileRoute('/search-data-repositories/')({
  component: DatasetExplorer,
});

// CUSTOMIZE: the filter definitions
const filterConfigs: FilterConfig[] = [
  {
    /**
     * Exact name of the property field in the data to filter on.
     */
    field: 'category',
    /**
     * Text to display in the label for the filter.
     */
    label: 'Category',
    operator: 'contains-one-of',
    /**
     * The kind of filter component and function to use. Must be "CheckboxList", "Slider", or "data range".
     */
    filterComponent: 'CheckboxList',
    /**
     * Extra options to pass to the filter based on the filter type.
     */
    filterProps: {
      options: [
        {
          label: 'Groundwater',
          value: 'Groundwater',
        },
        {
          label: 'Fires',
          value: 'Fires',
        },
        {
          label: 'Floods',
          value: 'Floods',
        },
        {
          label: 'Earthquakes',
          value: 'Earthquakes',
        },
      ],
    },
  },
  {
    field: 'tags',
    label: 'Tags',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        {
          label: 'Boreal forest',
          value: 'Boreal forest',
        },
        {
          label: 'Carbon and greenhouse gas emissions',
          value: 'Carbon and greenhouse gas emissions',
        },
        {
          label: 'Ecology',
          value: 'Ecology',
        },
      ],
    },
  },
  {
    field: 'publication_date',
    label: 'Publication Date',
    operator: 'between-dates-inclusive',
    filterComponent: 'DateRange',
  },
];

/**
 * The main explore page for the search-data-repositories Task Flow.
 * Displays a page header, `<FiltersPanel>`, `<DataListPanel>`, and `<PreviewPanel>`.
 */
function DatasetExplorer() {
  const [previewItem, setPreviewItem] = useState<any>();
  const [showFiltersPanel, setShowFiltersPanel] = useState(true);

  const handleCloseFilters = () => {
    setShowFiltersPanel(false);
  };

  const handleToggleFilters = () => {
    setShowFiltersPanel(!showFiltersPanel);
  };

  const handleClosePreview = () => {
    setPreviewItem(null);
  };

  return (
    <FilterContext>
      <Box>
        <PageHeader
          pageTitle="Search Data Repositories App"
          description="Description of this app section"
          className={classes.pageHeader}
        />
        <Box className={classes.body}>
          <Box className={classes.layoutRow}>
            {showFiltersPanel && (
              <Paper shadow="none" className={classes.filtersPaper}>
                <FiltersPanel
                  filterConfigs={filterConfigs}
                  onClose={handleCloseFilters}
                />
              </Paper>
            )}
            <Box className={classes.listWrapper}>
              <DataListPanel
                filterConfigs={filterConfigs}
                onToggleFiltersPanel={handleToggleFilters}
                previewItem={previewItem}
                setPreviewItem={setPreviewItem}
              />
            </Box>
            {previewItem && (
              <Box className={classes.previewWrapper}>
                <PreviewPanel
                  previewItem={previewItem}
                  onClose={handleClosePreview}
                />
              </Box>
            )}
          </Box>
        </Box>
      </Box>
    </FilterContext>
  );
}
