import React, { useCallback, useState } from 'react';
import {
  Box,
  Stack,
  StackProps,
  Text,
  TextInput,
  Tooltip,
} from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { IconCircleX } from '@tabler/icons-react';
import { CheckboxList } from '@/components/CheckboxList';
import { RangeSlider } from '@/components/RangeSlider';
import { useFilters } from '@/components/FilterContext/useFilters';
import { FilterComponent, FilterOperator } from '@/lib/filters.types';
import { hasValue } from '@/lib/strudel-utils';
import classes from './FilterField.module.css';

export interface FilterFieldProps extends StackProps {
  label: string;
  field: string;
  tooltip?: string;
  units?: string;
  operator: FilterOperator;
  filterComponent: FilterComponent;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filterProps?: any;
}

/**
 * Individual filter control bound to FilterContext.
 */
export const FilterField: React.FC<FilterFieldProps> = ({
  label,
  field,
  tooltip,
  units,
  operator,
  filterComponent,
  filterProps,
  className,
  ...rest
}) => {
  const { activeFilters, dispatch } = useFilters();
  const [sliderDraft, setSliderDraft] = useState<[number, number] | null>(null);
  const currentFilter = activeFilters.find((filter) => filter.field === field);
  const isActive = hasValue(currentFilter?.value);

  /**
   * When a filter is canceled, reset its value to the proper
   * empty or base state depending on the filter type.
   * In the activeFilters variable, empty filters will always be marked as null.
   */
  const handleCancelFilter = useCallback(() => {
    setSliderDraft(null);
    dispatch({
      type: 'SET_FILTER',
      payload: { field: field, value: null, operator },
    });
  }, [field, operator, dispatch]);

  /**
   * Render filter component based on the `filterComponent` prop.
   */
  const getFilterComponent = () => {
    switch (filterComponent) {
      case 'CheckboxList': {
        return (
          <CheckboxList
            values={
              (currentFilter?.value as string[] | number[] | null) ?? null
            }
            options={filterProps.options}
            onChange={(values) =>
              dispatch({
                type: 'SET_FILTER',
                payload: { field: field, value: values, operator },
              })
            }
            {...filterProps}
          />
        );
      }
      case 'RangeSlider': {
        const handleSliderChangeEnd = (values: [number, number]) => {
          let newValues: number[] | null = [...values];
          /** Set to null if both ends of slider are at min/max */
          if (values[0] === filterProps.min && values[1] === filterProps.max) {
            newValues = null;
          }
          setSliderDraft(null);
          dispatch({
            type: 'SET_FILTER',
            payload: { field: field, value: newValues, operator },
          });
        };

        const activeTuple = isActive
          ? (currentFilter?.value as [number, number])
          : ([filterProps.min, filterProps.max] as [number, number]);
        const sliderValue: [number, number] = sliderDraft ?? activeTuple;

        return (
          <RangeSlider
            min={filterProps.min}
            max={filterProps.max}
            value={sliderValue}
            onChange={(v) => setSliderDraft(v)}
            onChangeEnd={handleSliderChangeEnd}
            {...filterProps}
          />
        );
      }
      case 'DateRange': {
        const currentDateRange = currentFilter?.value;
        const hasDateValue =
          currentDateRange &&
          Array.isArray(currentDateRange) &&
          currentDateRange.length === 2;
        const currentMin =
          hasDateValue && Array.isArray(currentDateRange)
            ? (currentDateRange[0] as string | null)
            : null;
        const currentMax =
          hasDateValue && Array.isArray(currentDateRange)
            ? (currentDateRange[1] as string | null)
            : null;

        return (
          <Stack gap="sm">
            <DatePickerInput
              label="From"
              clearable
              value={currentMin}
              onChange={(v) =>
                dispatch({
                  type: 'SET_FILTER',
                  payload: {
                    field: field,
                    value: [v, currentMax],
                    operator,
                  },
                })
              }
            />
            <DatePickerInput
              label="To"
              clearable
              value={currentMax}
              onChange={(v) =>
                dispatch({
                  type: 'SET_FILTER',
                  payload: {
                    field: field,
                    value: [currentMin, v],
                    operator,
                  },
                })
              }
            />
          </Stack>
        );
      }
      case 'TextField': {
        return (
          <TextInput
            value={(currentFilter?.value as string) || ''}
            onChange={(e) =>
              dispatch({
                type: 'SET_FILTER',
                payload: {
                  field: field,
                  value: e.currentTarget.value,
                  operator,
                },
              })
            }
            {...filterProps}
          />
        );
      }
    }
  };

  const labelClasses = [
    classes.label,
    isActive ? classes.labelActive : '',
    tooltip ? classes.labelTooltip : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Stack
      gap="xs"
      className={className ? `${classes.field} ${className}` : classes.field}
      {...rest}
    >
      <Box className={classes.headerWrapper}>
        <Box
          className={
            isActive
              ? `${classes.header} ${classes.headerActive}`
              : classes.header
          }
          onClick={() => handleCancelFilter()}
        >
          {tooltip ? (
            <Tooltip label={tooltip} position="top" withArrow>
              <Text className={labelClasses}>{label}</Text>
            </Tooltip>
          ) : (
            <Text className={labelClasses}>{label}</Text>
          )}
          {units && <Text className={classes.units}>({units})</Text>}
          {isActive && <IconCircleX size={18} className={classes.cancelIcon} />}
        </Box>
      </Box>
      <Box>{getFilterComponent()}</Box>
    </Stack>
  );
};
