import { Accordion, Badge, Group, Stack, Text } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import React from 'react';
import { useFilters } from '@/components/FilterContext/useFilters';
import { hasValue } from '@/lib/strudel-utils';
import { FilterFieldProps } from '@/components/FilterField/FilterField';
import classes from './FilterGroup.module.css';

interface FilterGroupProps {
  label?: React.ReactNode;
  groupId: string | number;
  children: React.ReactNode;
}

export const FilterGroup: React.FC<FilterGroupProps> = ({
  label,
  groupId,
  children,
}) => {
  const { activeFilters, expandedGroup, dispatch } = useFilters();

  /**
   * Count the number of active filters in this group by using
   * the `field` prop from the FilterField children to look up
   * that filter in `activeFilters`
   */
  let activeChildren = 0;
  React.Children.forEach(children, (child) => {
    if (
      React.isValidElement(child) &&
      (child.props as FilterFieldProps).field &&
      hasValue(
        activeFilters.find(
          (f) => f.field === (child.props as FilterFieldProps).field
        )
      )
    ) {
      return activeChildren++;
    }
  });

  const itemValue = String(groupId);
  const currentValue = expandedGroup === groupId ? itemValue : null;

  const handleChange = (val: string | null) => {
    dispatch({
      type: 'SET_EXPANDED_GROUP',
      payload: val !== null ? groupId : false,
    });
  };

  return (
    <Accordion
      value={currentValue}
      onChange={handleChange}
      chevronPosition="left"
      chevron={<IconChevronRight size={16} />}
      classNames={{
        root: classes.accordion,
        item: classes.item,
        control: classes.control,
        chevron: classes.chevron,
      }}
    >
      <Accordion.Item value={itemValue}>
        <Accordion.Control>
          <Group gap="md" align="center">
            <Text className={classes.label}>{label}</Text>
            {activeChildren > 0 && (
              <Badge size="sm" variant="filled">
                {`${activeChildren} active`}
              </Badge>
            )}
          </Group>
        </Accordion.Control>
        <Accordion.Panel>
          <Stack gap="md">{children}</Stack>
        </Accordion.Panel>
      </Accordion.Item>
    </Accordion>
  );
};
