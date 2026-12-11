/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, Table, TableProps, Text } from '@mantine/core';
import {
  ColumnDef,
  RowData,
  columnSizingFeature,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import { ReactNode, useMemo } from 'react';
import { ArrayWithPopover } from '@/components/ArrayWithPopover';
import { CellWithPopover } from '@/components/CellWithPopover';
import { ChemicalFormula } from '@/components/ChemicalFormula';
import { hasValue } from '@/lib/strudel-utils';

const features = tableFeatures({ columnSizingFeature });

export type ScientificColumnDef<
  TData extends RowData,
  TValue = any,
> = ColumnDef<typeof features, TData, TValue> & {
  type?: 'number' | string;
  units?: string;
  decimals?: number;
  sigFigs?: number;
  isFormula?: boolean;
  hasPopover?: boolean;
};

export interface ScientificDataGridV2Props<TData extends RowData> extends Omit<
  TableProps,
  'data'
> {
  data: TData[];
  columns: ScientificColumnDef<TData, any>[];
  onRowClick?: (row: TData) => void;
}

function formatNumericValue(
  value: unknown,
  decimals?: number,
  sigFigs?: number
): ReactNode {
  if (!hasValue(value)) {
    return '-';
  }
  const num = typeof value === 'number' ? value : Number(value);
  if (Number.isNaN(num)) {
    return String(value);
  }
  if (decimals !== undefined) {
    if (num === 0) {
      return 0;
    }
    const threshold = 1 / Math.pow(10, decimals);
    if (num > 0 && num < threshold) {
      return `> ${threshold}`;
    }
    return num.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  if (sigFigs) {
    return num.toPrecision(sigFigs);
  }
  return num.toLocaleString();
}

function getScientificColumns<TData extends RowData>(
  columns: ScientificColumnDef<TData, any>[]
): ColumnDef<typeof features, TData, any>[] {
  return columns.map((column) => {
    const { type, units, decimals, sigFigs, isFormula, hasPopover, ...colDef } =
      column;
    const isNumeric =
      type === 'number' || decimals !== undefined || sigFigs !== undefined;

    const headerLabel =
      typeof colDef.header === 'string'
        ? colDef.header
        : (('accessorKey' in colDef ? String(colDef.accessorKey) : colDef.id) ??
          '');

    return {
      ...colDef,
      meta: { ...(colDef.meta as Record<string, unknown>), isNumeric },
      header:
        typeof colDef.header === 'function'
          ? colDef.header
          : () => (
              <Box>
                <Text size="sm" fw={700} lh={1.3}>
                  {headerLabel}
                </Text>
                {units && (
                  <Text size="xs" c="dimmed" fw={400} lh={1.2}>
                    {units}
                  </Text>
                )}
              </Box>
            ),
      cell:
        colDef.cell ??
        (({ getValue }) => {
          const value = getValue();

          if (Array.isArray(value)) {
            return <ArrayWithPopover values={value} />;
          }

          const content = isFormula ? (
            <ChemicalFormula content={String(value ?? '')} />
          ) : isNumeric ? (
            formatNumericValue(value, decimals, sigFigs)
          ) : (
            (value as ReactNode)
          );

          return hasPopover ? (
            <CellWithPopover>{content}</CellWithPopover>
          ) : (
            content
          );
        }),
    } as ColumnDef<typeof features, TData, any>;
  });
}

/**
 * Lightweight scientific data table built on TanStack Table and Mantine Table,
 * adding support for units in headers, numeric formatting (decimals / sigFigs),
 * chemical formulas, and hover popovers for long cells and arrays.
 */
export function ScientificDataGridV2<TData extends RowData>({
  data,
  columns,
  onRowClick,
  ...tableProps
}: ScientificDataGridV2Props<TData>) {
  const tableColumns = useMemo(() => getScientificColumns(columns), [columns]);

  const table = useTable({
    features,
    data,
    columns: tableColumns,
  });

  return (
    <Table role="grid" highlightOnHover {...tableProps}>
      <Table.Thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <Table.Tr key={headerGroup.id}>
            {headerGroup.headers.map((header) => {
              const isNumeric = Boolean(
                (header.column.columnDef.meta as { isNumeric?: boolean })
                  ?.isNumeric
              );
              const size = header.column.columnDef.size;
              return (
                <Table.Th
                  key={header.id}
                  ta={isNumeric ? 'right' : 'left'}
                  style={{
                    verticalAlign: 'top',
                    ...(size ? { width: size, maxWidth: size } : undefined),
                  }}
                >
                  {header.isPlaceholder ? null : (
                    <table.FlexRender header={header} />
                  )}
                </Table.Th>
              );
            })}
          </Table.Tr>
        ))}
      </Table.Thead>
      <Table.Tbody>
        {table.getRowModel().rows.map((row) => (
          <Table.Tr
            key={row.id}
            data-testid="scientific-data-grid-row"
            onClick={onRowClick ? () => onRowClick(row.original) : undefined}
            style={onRowClick ? { cursor: 'pointer' } : undefined}
          >
            {row.getAllCells().map((cell) => {
              const isNumeric = Boolean(
                (cell.column.columnDef.meta as { isNumeric?: boolean })
                  ?.isNumeric
              );
              const size = cell.column.columnDef.size;
              return (
                <Table.Td
                  key={cell.id}
                  role="gridcell"
                  ta={isNumeric ? 'right' : 'left'}
                  style={size ? { width: size, maxWidth: size } : undefined}
                >
                  <table.FlexRender cell={cell} />
                </Table.Td>
              );
            })}
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}
