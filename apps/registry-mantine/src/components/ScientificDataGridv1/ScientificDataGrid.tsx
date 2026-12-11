/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Box,
  Checkbox,
  Group,
  LoadingOverlay,
  Pagination,
  ScrollArea,
  Select,
  Table,
  Text,
  TextInput,
} from '@mantine/core';
import {
  IconArrowDown,
  IconArrowUp,
  IconArrowsSort,
  IconSearch,
} from '@tabler/icons-react';
import {
  ColumnDef,
  PaginationState,
  RowSelectionState,
  SortingState,
  columnSizingFeature,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
} from '@tanstack/react-table';
import React, { ReactNode, useMemo, useState } from 'react';
import { ArrayWithPopover } from '@/components/ArrayWithPopover';
import { CellWithPopover } from '@/components/CellWithPopover';
import { ChemicalFormula } from '@/components/ChemicalFormula';
import { hasValue } from '@/lib/strudel-utils';
import classes from './ScientificDataGrid.module.css';

export interface ScientificDataGridRenderCellParams<T = any> {
  value: any;
  formattedValue: any;
  row: T;
  field: string;
}

export interface ScientificDataGridColDef<T = any> {
  field: string;
  headerName?: string;
  type?: 'string' | 'number' | 'boolean' | 'date' | 'actions' | string;
  width?: number;
  minWidth?: number;
  flex?: number;
  align?: 'left' | 'center' | 'right';
  headerAlign?: 'left' | 'center' | 'right';
  sortable?: boolean;
  sortComparator?: (v1: any, v2: any) => number;
  units?: string;
  decimals?: number;
  sigFigs?: number;
  isFormula?: boolean;
  hasPopover?: boolean;
  cellClassName?: string;
  valueGetter?: (value: any, row: T) => any;
  valueFormatter?: (value: any, row: T) => ReactNode;
  renderCell?: (params: ScientificDataGridRenderCellParams<T>) => ReactNode;
  renderHeader?: (params: {
    colDef: ScientificDataGridColDef<T>;
  }) => ReactNode;
}

export type GridRowId = string | number;

export interface GridPaginationModel {
  page: number;
  pageSize: number;
}

export interface ScientificDataGridProps<T extends Record<string, any> = any> {
  rows: T[];
  columns: ScientificDataGridColDef<T>[];
  getRowId?: (row: T) => GridRowId;
  loading?: boolean;
  checkboxSelection?: boolean;
  rowSelectionModel?: GridRowId[];
  onRowSelectionModelChange?: (ids: GridRowId[]) => void;
  onRowClick?: (params: { row: T; id: GridRowId }) => void;
  disableRowSelectionOnClick?: boolean;
  hideFooter?: boolean;
  hideFooterPagination?: boolean;
  pageSizeOptions?: number[];
  initialState?: {
    pagination?: {
      paginationModel?: {
        page?: number;
        pageSize?: number;
      };
    };
    sorting?: {
      sortModel?: Array<{ field: string; sort?: 'asc' | 'desc' | null }>;
    };
  };
  paginationMode?: 'client' | 'server';
  paginationModel?: GridPaginationModel;
  onPaginationModelChange?: (model: GridPaginationModel) => void;
  rowCount?: number;
  sortingMode?: 'client' | 'server';
  className?: string;
  emptyMessage?: string;
  toolbar?: ReactNode;
  showQuickFilter?: boolean;
  withColumnBorders?: boolean;
}

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns,
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
  columnSizingFeature,
});

const EMPTY_ROWS: any[] = [];

const CellWrapper: React.FC<{ hasPopover?: boolean; children: ReactNode }> = ({
  hasPopover,
  children,
}) => {
  if (hasPopover) {
    return <CellWithPopover>{children}</CellWithPopover>;
  }
  return <>{children}</>;
};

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
  if ((decimals !== undefined && decimals > 0) || decimals === 0) {
    if (num === 0) {
      return 0;
    }
    const threshold = 1 / Math.pow(10, decimals);
    if (num < threshold) {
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

/**
 * Scientific data table built on TanStack Table and Mantine Table,
 * with built-in support for units, decimals, significant figures,
 * chemical formulas, array/cell popovers, sorting, selection, and pagination.
 */
export function ScientificDataGrid<T extends Record<string, any> = any>({
  rows,
  columns,
  getRowId,
  loading = false,
  checkboxSelection = false,
  rowSelectionModel,
  onRowSelectionModelChange,
  onRowClick,
  disableRowSelectionOnClick = false,
  hideFooter = false,
  hideFooterPagination = false,
  pageSizeOptions = [5, 10, 25, 50, 100],
  initialState,
  paginationMode = 'client',
  paginationModel: controlledPagination,
  onPaginationModelChange,
  rowCount,
  sortingMode = 'client',
  className,
  emptyMessage = 'No rows',
  toolbar,
  showQuickFilter = false,
  withColumnBorders = false,
}: ScientificDataGridProps<T>) {
  const [quickFilter, setQuickFilter] = useState('');
  const safeRows = useMemo(() => {
    const base = rows ?? EMPTY_ROWS;
    if (!showQuickFilter || !quickFilter.trim()) {
      return base;
    }
    const needle = quickFilter.trim().toLowerCase();
    return base.filter((row) =>
      JSON.stringify(row).toLowerCase().includes(needle)
    );
  }, [rows, showQuickFilter, quickFilter]);

  const [sorting, setSorting] = useState<SortingState>(() =>
    (initialState?.sorting?.sortModel ?? [])
      .filter((s) => s.sort === 'asc' || s.sort === 'desc')
      .map((s) => ({ id: s.field, desc: s.sort === 'desc' }))
  );
  const [internalPagination, setInternalPagination] = useState<PaginationState>(
    {
      pageIndex: initialState?.pagination?.paginationModel?.page ?? 0,
      pageSize: initialState?.pagination?.paginationModel?.pageSize ?? 5,
    }
  );
  const [internalRowSelection, setInternalRowSelection] =
    useState<RowSelectionState>({});

  const paginationState: PaginationState = controlledPagination
    ? {
        pageIndex: controlledPagination.page,
        pageSize: controlledPagination.pageSize,
      }
    : internalPagination;

  const rowSelectionState: RowSelectionState = useMemo(() => {
    if (rowSelectionModel !== undefined) {
      const next: RowSelectionState = {};
      for (const id of rowSelectionModel) {
        next[String(id)] = true;
      }
      return next;
    }
    return internalRowSelection;
  }, [rowSelectionModel, internalRowSelection]);

  const handlePaginationChange = (
    updater: PaginationState | ((old: PaginationState) => PaginationState)
  ) => {
    const next =
      typeof updater === 'function' ? updater(paginationState) : updater;
    if (onPaginationModelChange) {
      onPaginationModelChange({
        page: next.pageIndex,
        pageSize: next.pageSize,
      });
    } else {
      setInternalPagination(next);
    }
  };

  const handleRowSelectionChange = (
    updater: RowSelectionState | ((old: RowSelectionState) => RowSelectionState)
  ) => {
    const next =
      typeof updater === 'function' ? updater(rowSelectionState) : updater;
    if (onRowSelectionModelChange) {
      const selectedIds: GridRowId[] = [];
      for (const [key, selected] of Object.entries(next)) {
        if (!selected) continue;
        const matchingRow = safeRows.find((r, idx) => {
          const id = getRowId ? getRowId(r) : (r.id ?? idx);
          return String(id) === key;
        });
        if (matchingRow) {
          selectedIds.push(
            getRowId ? getRowId(matchingRow) : (matchingRow.id ?? key)
          );
        } else {
          selectedIds.push(key);
        }
      }
      onRowSelectionModelChange(selectedIds);
    } else {
      setInternalRowSelection(next);
    }
  };

  const tableColumns = useMemo<ColumnDef<typeof features, T, any>[]>(() => {
    const cols: ColumnDef<typeof features, T, any>[] = [];

    if (checkboxSelection) {
      cols.push({
        id: '__select__',
        size: 44,
        enableSorting: false,
        header: ({ table }) => (
          <Checkbox
            aria-label="Select all rows"
            checked={table.getIsAllRowsSelected()}
            indeterminate={table.getIsSomeRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            aria-label={`Select row ${row.id}`}
            checked={row.getIsSelected()}
            disabled={!row.getCanSelect()}
            onChange={row.getToggleSelectedHandler()}
            onClick={(e) => e.stopPropagation()}
          />
        ),
      });
    }

    for (const colDef of columns) {
      const {
        field,
        headerName,
        type,
        width,
        minWidth,
        units,
        decimals,
        sigFigs,
        isFormula,
        hasPopover,
        valueGetter,
        valueFormatter,
        renderCell,
        renderHeader,
        sortable = type !== 'actions',
        sortComparator,
      } = colDef;

      cols.push({
        id: field,
        accessorFn: (row: T) => {
          const raw = row[field];
          return valueGetter ? valueGetter(raw, row) : raw;
        },
        size: width,
        minSize: minWidth,
        enableSorting: sortable,
        sortFn: sortComparator
          ? (rowA, rowB, columnId) =>
              sortComparator(rowA.getValue(columnId), rowB.getValue(columnId))
          : undefined,
        meta: colDef,
        header: () => {
          if (renderHeader) {
            return renderHeader({ colDef });
          }
          return (
            <Box className={classes.headerText}>
              <Text component="span" className={classes.headerTitle}>
                {headerName ?? field}
              </Text>
              {units && (
                <Text component="span" className={classes.headerUnits}>
                  {units}
                </Text>
              )}
            </Box>
          );
        },
        cell: ({ row, getValue }) => {
          const value = getValue();
          let formattedValue: ReactNode = value;
          if (valueFormatter) {
            formattedValue = valueFormatter(value, row.original);
          } else if (type === 'number') {
            formattedValue = formatNumericValue(value, decimals, sigFigs);
          }

          if (renderCell) {
            return renderCell({
              value,
              formattedValue,
              row: row.original,
              field,
            });
          }

          if (Array.isArray(value)) {
            return <ArrayWithPopover values={value} />;
          }

          if (isFormula) {
            return (
              <CellWrapper hasPopover={hasPopover}>
                <ChemicalFormula content={String(value ?? '')} />
              </CellWrapper>
            );
          }

          return (
            <CellWrapper hasPopover={hasPopover}>{formattedValue}</CellWrapper>
          );
        },
      });
    }

    return cols;
  }, [columns, checkboxSelection]);

  const totalRows =
    paginationMode === 'server' && rowCount !== undefined
      ? rowCount
      : safeRows.length;

  const isPaginationDisabled = hideFooter || hideFooterPagination;

  const table = useTable({
    features,
    data: safeRows,
    columns: tableColumns,
    getRowId: (row, index) =>
      String(getRowId ? getRowId(row) : (row.id ?? index)),
    state: {
      sorting,
      pagination: isPaginationDisabled
        ? { pageIndex: 0, pageSize: Math.max(safeRows.length, 1) }
        : paginationState,
      rowSelection: rowSelectionState,
    },
    onSortingChange: setSorting,
    onPaginationChange: handlePaginationChange,
    onRowSelectionChange: handleRowSelectionChange,
    manualPagination: paginationMode === 'server',
    manualSorting: sortingMode === 'server',
    rowCount: paginationMode === 'server' ? totalRows : undefined,
    enableRowSelection: checkboxSelection,
  });

  const visibleRows = table.getRowModel().rows;
  const pageCount = Math.max(
    1,
    Math.ceil(totalRows / Math.max(paginationState.pageSize, 1))
  );
  const startRow =
    totalRows === 0
      ? 0
      : paginationState.pageIndex * paginationState.pageSize + 1;
  const endRow = Math.min(
    totalRows,
    (paginationState.pageIndex + 1) * paginationState.pageSize
  );

  const normalizedPageSizeOptions = useMemo(() => {
    const set = new Set(pageSizeOptions);
    set.add(paginationState.pageSize);
    return Array.from(set)
      .sort((a, b) => a - b)
      .map(String);
  }, [pageSizeOptions, paginationState.pageSize]);

  return (
    <Box
      className={
        className ? `${classes.container} ${className}` : classes.container
      }
    >
      <LoadingOverlay visible={loading} zIndex={10} />
      {(toolbar || showQuickFilter) && (
        <Box className={classes.toolbar}>
          {toolbar}
          {showQuickFilter && (
            <TextInput
              size="xs"
              placeholder="Search..."
              aria-label="Quick filter"
              leftSection={<IconSearch size={14} />}
              value={quickFilter}
              onChange={(e) => setQuickFilter(e.currentTarget.value)}
              className={classes.quickFilterInput}
            />
          )}
        </Box>
      )}
      <ScrollArea className={classes.scrollArea}>
        <Table
          role="grid"
          highlightOnHover
          withTableBorder={false}
          withColumnBorders={withColumnBorders}
          className={classes.table}
        >
          <Table.Thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <Table.Tr key={headerGroup.id} className={classes.headerRow}>
                {headerGroup.headers.map((header) => {
                  const colDef = header.column.columnDef.meta as
                    | ScientificDataGridColDef<T>
                    | undefined;
                  const isSelectCol = header.column.id === '__select__';
                  const isNumber = colDef?.type === 'number';
                  const align =
                    colDef?.headerAlign ??
                    colDef?.align ??
                    (isNumber ? 'right' : 'left');
                  const canSort = header.column.getCanSort();
                  const sortDir = header.column.getIsSorted();

                  return (
                    <Table.Th
                      key={header.id}
                      onClick={
                        canSort
                          ? header.column.getToggleSortingHandler()
                          : undefined
                      }
                      style={{
                        width: colDef?.width,
                        minWidth: colDef?.minWidth,
                      }}
                      className={[
                        classes.headerCell,
                        isSelectCol ? classes.checkboxCell : '',
                        canSort ? classes.headerCellSortable : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {header.isPlaceholder ? null : isSelectCol ? (
                        <table.FlexRender header={header} />
                      ) : (
                        <Box
                          className={[
                            classes.headerContent,
                            align === 'right' ? classes.headerContentRight : '',
                            align === 'center'
                              ? classes.headerContentCenter
                              : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          <table.FlexRender header={header} />
                          {canSort && (
                            <span
                              className={
                                sortDir
                                  ? `${classes.sortIcon} ${classes.sortIconActive}`
                                  : classes.sortIcon
                              }
                            >
                              {sortDir === 'asc' ? (
                                <IconArrowUp size={14} />
                              ) : sortDir === 'desc' ? (
                                <IconArrowDown size={14} />
                              ) : (
                                <IconArrowsSort size={14} />
                              )}
                            </span>
                          )}
                        </Box>
                      )}
                    </Table.Th>
                  );
                })}
              </Table.Tr>
            ))}
          </Table.Thead>
          <Table.Tbody>
            {visibleRows.length === 0 ? (
              <Table.Tr>
                <Table.Td colSpan={tableColumns.length}>
                  <Box className={classes.emptyState}>{emptyMessage}</Box>
                </Table.Td>
              </Table.Tr>
            ) : (
              visibleRows.map((row) => {
                const isSelected = row.getIsSelected();
                const handleRowClick = () => {
                  if (checkboxSelection && !disableRowSelectionOnClick) {
                    row.toggleSelected();
                  }
                  if (onRowClick) {
                    const id = getRowId
                      ? getRowId(row.original)
                      : (row.original.id ?? row.id);
                    onRowClick({ row: row.original, id });
                  }
                };
                return (
                  <Table.Tr
                    key={row.id}
                    data-testid="scientific-data-grid-row"
                    data-row-id={row.id}
                    onClick={
                      onRowClick ||
                      (checkboxSelection && !disableRowSelectionOnClick)
                        ? handleRowClick
                        : undefined
                    }
                    className={[
                      classes.row,
                      onRowClick ||
                      (checkboxSelection && !disableRowSelectionOnClick)
                        ? classes.rowClickable
                        : '',
                      isSelected ? classes.rowSelected : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {row.getAllCells().map((cell) => {
                      const colDef = cell.column.columnDef.meta as
                        | ScientificDataGridColDef<T>
                        | undefined;
                      const isSelectCol = cell.column.id === '__select__';
                      const isNumber = colDef?.type === 'number';
                      const align =
                        colDef?.align ?? (isNumber ? 'right' : 'left');
                      return (
                        <Table.Td
                          key={cell.id}
                          role="gridcell"
                          style={{
                            width: colDef?.width,
                            minWidth: colDef?.minWidth,
                          }}
                          className={[
                            classes.cell,
                            isSelectCol ? classes.checkboxCell : '',
                            align === 'right' ? classes.cellRight : '',
                            align === 'center' ? classes.cellCenter : '',
                            colDef?.cellClassName ?? '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          <table.FlexRender cell={cell} />
                        </Table.Td>
                      );
                    })}
                  </Table.Tr>
                );
              })
            )}
          </Table.Tbody>
        </Table>
      </ScrollArea>
      {!hideFooter && !hideFooterPagination && (
        <Box className={classes.footer}>
          <Group gap="md" align="center">
            <Box className={classes.pageSizeControl}>
              <Text size="xs" c="dimmed">
                Rows per page:
              </Text>
              <Select
                size="xs"
                aria-label="Rows per page"
                data={normalizedPageSizeOptions}
                value={String(paginationState.pageSize)}
                onChange={(val) => {
                  if (val) {
                    handlePaginationChange({
                      pageIndex: 0,
                      pageSize: Number(val),
                    });
                  }
                }}
                className={classes.pageSizeSelect}
                allowDeselect={false}
              />
            </Box>
            <Text size="xs" c="dimmed">
              {totalRows === 0
                ? '0 of 0'
                : `${startRow}–${endRow} of ${totalRows}`}
            </Text>
          </Group>
          <Pagination
            size="sm"
            total={pageCount}
            value={paginationState.pageIndex + 1}
            onChange={(page) =>
              handlePaginationChange({
                pageIndex: page - 1,
                pageSize: paginationState.pageSize,
              })
            }
          />
        </Box>
      )}
    </Box>
  );
}
