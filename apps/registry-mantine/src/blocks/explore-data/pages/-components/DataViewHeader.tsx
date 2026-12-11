import { IconFilter } from '@tabler/icons-react';
import { Button, Group, TextInput, Title } from '@mantine/core';
import React from 'react';
import classes from '../explore-data.module.css';

interface DataViewHeaderProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  onToggleFiltersPanel: () => void;
}

/**
 * Data table header section with filters button and search bar
 */
export const DataViewHeader: React.FC<DataViewHeaderProps> = ({
  searchTerm,
  setSearchTerm,
  onToggleFiltersPanel,
}) => {
  const handleSearch: React.ChangeEventHandler<HTMLInputElement> = (evt) => {
    setSearchTerm(evt.currentTarget.value);
  };

  return (
    <Group gap="md" align="center" className={classes.dataViewHeader}>
      <Title order={2} size="h4" className={classes.headerTitle}>
        Entity List
      </Title>
      <Button
        variant="subtle"
        leftSection={<IconFilter size={16} />}
        onClick={onToggleFiltersPanel}
      >
        Filters
      </Button>
      <TextInput
        aria-label="Search"
        placeholder="Search"
        size="sm"
        value={searchTerm}
        onChange={handleSearch}
      />
    </Group>
  );
};
