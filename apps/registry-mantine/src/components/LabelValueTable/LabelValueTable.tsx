import React from 'react';
import { Table, TableProps } from '@mantine/core';
import classes from './LabelValueTable.module.css';

interface LabelValuePair {
  label: React.ReactNode;
  value: React.ReactNode;
}

export interface LabelValueTableProps extends TableProps {
  rows?: LabelValuePair[];
  labelWidth?: number;
}

/**
 * Component for displaying a flat list of label-value pairs
 * in a two column table.
 */
export const LabelValueTable: React.FC<LabelValueTableProps> = ({
  rows,
  labelWidth = 150,
  ...rest
}) => {
  return (
    <Table
      withRowBorders={false}
      verticalSpacing="xs"
      aria-label="label value table"
      {...rest}
    >
      <Table.Tbody>
        {rows?.map((row, i) => (
          <Table.Tr key={`${String(row.label)}-${i}`} className={classes.row}>
            <Table.Th
              w={labelWidth}
              scope="row"
              className={classes.labelCell}
            >
              {row.label}
            </Table.Th>
            <Table.Td className={classes.valueCell}>{row.value}</Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
};
