import React, { useCallback, useState } from 'react';
import {
  Box,
  Stack,
  StackProps,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { CheckboxList } from '@/components/CheckboxList';
import { RangeSlider } from '@/components/RangeSlider';
import { DatePicker } from '@mui/x-date-pickers';
import { useFilters } from '@/components/FilterContext/useFilters';
import { FilterComponent, FilterOperator } from '@/lib/filters.types';
import { hasValue } from '@/lib/strudel-utils';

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
 *
 */
export const FilterField: React.FC<FilterFieldProps> = ({
  label,
  field,
  tooltip,
  units,
  operator,
  filterComponent,
  filterProps,
  ...rest
}) => {
  const { activeFilters, dispatch } = useFilters();
  const [sliderDraft, setSliderDraft] = useState<number[] | null>(null);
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
        const handleSliderChange = (
          _event: Event | React.SyntheticEvent<Element, Event>,
          values: number | number[]
        ) => {
          if (!Array.isArray(values)) {
            return;
          }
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

        const sliderValue =
          sliderDraft ??
          (isActive
            ? (currentFilter?.value as number[])
            : [filterProps.min, filterProps.max]);

        return (
          <RangeSlider
            getAriaLabel={() => field}
            valueLabelDisplay="auto"
            min={filterProps.min}
            max={filterProps.max}
            value={sliderValue}
            onChange={(_e, v) => setSliderDraft(v as number[])}
            onChangeCommitted={handleSliderChange}
            {...filterProps}
          />
        );
      }
      case 'DateRange': {
        const currentDateRange = activeFilters.find(
          (filter) => filter.field === filter.field
        )?.value;
        const hasDateValue =
          currentDateRange &&
          Array.isArray(currentDateRange) &&
          currentDateRange.length === 2;
        const currentMin =
          hasDateValue && Array.isArray(currentDateRange)
            ? currentDateRange[0]
            : null;
        const currentMax =
          hasDateValue && Array.isArray(currentDateRange)
            ? currentDateRange[1]
            : null;

        return (
          <Stack spacing={2}>
            <DatePicker
              label="From"
              slotProps={{
                actionBar: {
                  actions: ['clear', 'today'],
                },
              }}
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
            <DatePicker
              label="To"
              slotProps={{
                actionBar: {
                  actions: ['clear', 'today'],
                },
              }}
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
          <TextField
            value={(currentFilter?.value as string) || ''}
            onChange={(e) =>
              dispatch({
                type: 'SET_FILTER',
                payload: { field: field, value: e.target.value, operator },
              })
            }
            fullWidth
            {...filterProps}
          />
        );
      }
    }
  };

  return (
    <Stack
      spacing={1}
      sx={{
        paddingBottom: 2,
        borderBottom: '1px solid',
        borderBottomColor: 'grey.300',
        '&:last-child': {
          borderBottom: 'none',
          paddingBottom: 0,
        },
      }}
      {...rest}
    >
      <Box display="inline-block">
        <Stack
          direction="row"
          spacing={1}
          onClick={() => handleCancelFilter()}
          sx={{
            cursor: isActive ? 'pointer' : 'default',
            display: 'inline-flex',
          }}
        >
          {tooltip && (
            <Tooltip title={tooltip} placement="top" arrow>
              <Typography
                fontWeight="bold"
                color={isActive ? 'primary' : 'auto'}
                sx={{
                  textDecoration: 'underline',
                  textDecorationStyle: 'dotted',
                  textUnderlineOffset: '0.25rem',
                }}
              >
                {label}
              </Typography>
            </Tooltip>
          )}
          {!tooltip && (
            <Typography
              fontWeight="bold"
              color={isActive ? 'primary' : 'default'}
            >
              {label}
            </Typography>
          )}
          {units && (
            <Typography color="grey.700" fontSize="small">
              ({units})
            </Typography>
          )}
          {isActive && <CancelOutlinedIcon color="primary" />}
        </Stack>
      </Box>
      <Box>{getFilterComponent()}</Box>
    </Stack>
  );
};
