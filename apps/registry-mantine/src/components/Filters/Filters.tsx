/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { FilterState } from '@/components/FilterContext/FilterContext';
import { useFilters } from '@/components/FilterContext/useFilters';
import { hasValue } from '@/lib/strudel-utils';
import { IconX } from '@tabler/icons-react';
import {
  ActionIcon,
  Badge,
  Box,
  BoxProps,
  Button,
  Stack,
  Text,
} from '@mantine/core';
import React from 'react';
import classes from './Filters.module.css';

export interface FilterPanelProps extends Omit<BoxProps, 'onChange'> {
  onChange?: (activeFilters: FilterState['activeFilters']) => void;
  onClose?: () => any;
  config?: any;
  header?: React.ReactNode;
  grouped?: boolean;
  children?: React.ReactNode;
}

/**
 * Composable container for `FilterField`(s) and `FilterGroup`(s).
 * Acts as a multi-dimensional input where you can monitor
 * the active state of all filters contained inside the component.
 */
export const Filters: React.FC<FilterPanelProps> = ({
  header = 'Filters',
  grouped = true,
  onChange,
  onClose,
  config,
  children,
  ...rest
}) => {
  const { activeFilters, dispatch } = useFilters();

  /**
   * Count the number of active filters in this group by using
   * the `field` prop from the FilterField children to look up
   * that filter in `activeFilters`
   */
  let activeChildren = 0;
  React.Children.forEach(children, (child) => {
    if (
      React.isValidElement(child) &&
      (child.props as any).field &&
      hasValue(
        activeFilters.find((f: any) => f.field === (child.props as any).field)
      )
    ) {
      return activeChildren++;
    }
  });

  const handleReset = () => {
    dispatch({ type: 'SET_ACTIVE_FILTERS', payload: [] });
  };

  return (
    <Box {...rest}>
      <Stack gap={0}>
        {header && (
          <Box className={classes.header}>
            <Box className={classes.headerTitle}>
              <Text>{header}</Text>
              {activeChildren > 0 && (
                <Badge size="sm" variant="filled">
                  {`${activeChildren} active`}
                </Badge>
              )}
            </Box>
            <Button
              variant="outline"
              size="compact-sm"
              onClick={handleReset}
              className={classes.resetButton}
            >
              Reset
            </Button>
            <ActionIcon
              variant="subtle"
              color="gray"
              onClick={onClose}
              aria-label="Close filters"
            >
              <IconX size={18} />
            </ActionIcon>
          </Box>
        )}
        {grouped && <Stack gap={0}>{children}</Stack>}
        {!grouped && (
          <Stack gap="md" className={classes.ungroupedBody}>
            {children}
          </Stack>
        )}
      </Stack>
    </Box>
  );
};
