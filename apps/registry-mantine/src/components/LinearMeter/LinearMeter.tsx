import { Progress, ProgressProps } from '@mantine/core';
import React from 'react';
import classes from './LinearMeter.module.css';

export interface LinearMeterProps extends Omit<ProgressProps, 'value'> {
  value?: number;
}

/**
 * Styled version of the Mantine Progress component that can be
 * used to show one-dimensional data in a horizontal meter.
 */
export const LinearMeter: React.FC<LinearMeterProps> = ({
  value = 0,
  ...props
}) => {
  return (
    <Progress
      value={value}
      classNames={{
        root: classes.root,
        section: classes.section,
      }}
      {...props}
    />
  );
};
