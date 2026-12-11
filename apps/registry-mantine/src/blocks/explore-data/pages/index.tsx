import { Box, Paper } from '@mantine/core';
import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { FilterContext } from '@/components/FilterContext';
import { FiltersPanel } from '@/components/FiltersPanel';
import { PageHeader } from '@/components/PageHeader';
import { FilterConfig } from '@/lib/filters.types';
import { DataView } from './-components/DataView';
import { DataViewHeader } from './-components/DataViewHeader';
import { PreviewPanel } from './-components/PreviewPanel';
import classes from './explore-data.module.css';

export const Route = createFileRoute('/explore-data/')({
  component: DataExplorer,
});

// CUSTOMIZE: the filter definitions
const filterConfigs: FilterConfig[] = [
  {
    field: 'Discovery Method',
    label: 'Discovery Method',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        {
          label: 'Astrometry',
          value: 'Astrometry',
        },
        {
          label: 'Disk Kinematics',
          value: 'Disk Kinematics',
        },
        {
          label: 'Eclipse Timing Variations',
          value: 'Eclipse Timing Variations',
        },
        {
          label: 'Imaging',
          value: 'Imaging',
        },
        {
          label: 'Microlensing',
          value: 'Microlensing',
        },
        {
          label: 'Radial Velocity',
          value: 'Radial Velocity',
        },
        {
          label: 'Transit',
          value: 'Transit',
        },
      ],
    },
  },
  {
    field: 'Mass',
    label: 'Mass',
    operator: 'between-inclusive',
    filterComponent: 'RangeSlider',
    filterProps: {
      min: 0,
      max: 10000,
    },
  },
];

/**
 * Main explorer page in the explore-data Task Flow.
 * This page includes the page header, filters panel,
 * main table, and the table row preview panel.
 */
function DataExplorer() {
  const [searchTerm, setSearchTerm] = useState('');
  const [previewItem, setPreviewItem] = useState<Record<
    string,
    unknown
  > | null>(null);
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
          // CUSTOMIZE: the page title
          pageTitle="Explore Data App"
          // CUSTOMIZE: the page description
          description="Description of this app"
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
            <Paper shadow="none" className={classes.tablePaper}>
              <DataViewHeader
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onToggleFiltersPanel={handleToggleFilters}
              />
              <DataView
                filterConfigs={filterConfigs}
                searchTerm={searchTerm}
                setPreviewItem={setPreviewItem}
              />
            </Paper>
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
