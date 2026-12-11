import React, { useState } from 'react';
import {
  Box,
  RangeSlider as MantineRangeSlider,
  RangeSliderProps as MantineRangeSliderProps,
} from '@mantine/core';
import classes from './RangeSlider.module.css';

export type RangeSliderProps = MantineRangeSliderProps;

/**
 * Custom wrapper for the Mantine RangeSlider component where
 * the user is selecting a range of values.
 */
export const RangeSlider: React.FC<RangeSliderProps> = ({
  min = 0,
  max = 100,
  value: controlledValue,
  onChange,
  ...rest
}) => {
  const [internalValue, setInternalValue] = useState<[number, number]>([
    min,
    max,
  ]);

  const value = controlledValue ?? internalValue;

  const handleChange = (v: [number, number]) => {
    if (onChange) {
      onChange(v);
    } else {
      setInternalValue(v);
    }
  };

  const marks = [
    {
      value: min,
      label: String(min),
    },
    {
      value: max,
      label: String(max),
    },
  ];

  return (
    <Box className={classes.wrapper}>
      <MantineRangeSlider
        value={value}
        onChange={handleChange}
        min={min}
        max={max}
        marks={marks}
        {...rest}
      />
    </Box>
  );
};
