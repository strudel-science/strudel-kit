import { Checkbox, Stack, StackProps } from '@mantine/core';
import React, { useState } from 'react';
import classes from './CheckboxList.module.css';

export type CheckboxOptionValue = string | number;

export interface CheckboxOption {
  label: string;
  value: CheckboxOptionValue;
}

interface CheckboxListProps extends Omit<StackProps, 'onChange'> {
  values: CheckboxOptionValue[] | null;
  options: CheckboxOption[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onChange?: (values: CheckboxOptionValue[] | null) => any;
}

/**
 * Generate a list of checkboxes from an array of options
 * and control the selected values as an array.
 */
export const CheckboxList: React.FC<CheckboxListProps> = ({
  options = [],
  onChange,
  values,
  className,
  ...rest
}) => {
  const [internalValues, setInternalValues] = useState<
    CheckboxOptionValue[] | null
  >(values);

  const checkValues = onChange ? values : internalValues;

  const handleChange = (checked: boolean, value: CheckboxOption['value']) => {
    let newValues: CheckboxOptionValue[] | null = checkValues;
    if (checkValues === null && checked) {
      newValues = [value];
    } else if (checkValues !== null && checked) {
      newValues = [...checkValues, value];
    } else if (checkValues !== null && !checked) {
      const filtered = checkValues.filter((v) => v !== value);
      newValues = filtered.length > 0 ? filtered : null;
    }

    if (onChange) {
      onChange(newValues);
    } else {
      setInternalValues(newValues);
    }
  };

  return (
    <Stack
      className={className ? `${classes.root} ${className}` : classes.root}
      {...rest}
    >
      {options.map((option, i) => (
        <Checkbox
          key={`${option.value}-${i}`}
          label={option.label}
          checked={!!checkValues && checkValues.indexOf(option.value) > -1}
          value={String(option.value)}
          onChange={(e) => handleChange(e.currentTarget.checked, option.value)}
        />
      ))}
    </Stack>
  );
};
