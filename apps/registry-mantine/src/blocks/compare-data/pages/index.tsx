import {
  Box,
  Button,
  Checkbox,
  Container,
  Group,
  Paper,
  TextInput,
} from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { AppLink } from '@/components/AppLink';
import { createFileRoute } from '@tanstack/react-router';
import { useCompareData } from './-context/ContextProvider';
import { setSelectedRows } from './-context/actions';
import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';
import classes from './compare-data.module.css';

export const Route = createFileRoute('/compare-data/')({
  component: ScenarioList,
});

function SelectAllCheckbox({ ids }: { ids: Array<string | number> }) {
  const { state, dispatch } = useCompareData();
  const selectedSet = new Set(state.selectedRows.map(String));
  const allSelected =
    ids.length > 0 && ids.every((id) => selectedSet.has(String(id)));
  const someSelected =
    !allSelected && ids.some((id) => selectedSet.has(String(id)));

  return (
    <Checkbox
      aria-label="Select all rows"
      checked={allSelected}
      indeterminate={someSelected}
      onChange={() => dispatch(setSelectedRows(allSelected ? [] : ids))}
    />
  );
}

function RowSelectCheckbox({ id }: { id: string | number }) {
  const { state, dispatch } = useCompareData();
  const checked = state.selectedRows.some(
    (item) => String(item) === String(id)
  );

  return (
    <Checkbox
      aria-label={`Select row ${String(id)}`}
      checked={checked}
      onChange={() => {
        const next = checked
          ? state.selectedRows.filter((item) => String(item) !== String(id))
          : [...state.selectedRows, id];
        dispatch(setSelectedRows(next));
      }}
    />
  );
}

/**
 * List page to show comparable items in the compare-data Task Flow.
 * Items in this table are selectable and can be sent to the `<ScenarioComparison>`
 * page to be rendered in the comparison table.
 */
function ScenarioList() {
  const { state } = useCompareData();
  const [search, setSearch] = useState('');

  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return state.data;
    return state.data.filter((row) =>
      JSON.stringify(row).toLowerCase().includes(query)
    );
  }, [state.data, search]);

  const filteredIds = useMemo(
    () => filteredData.map((row) => row[state.dataIdField] as string | number),
    [filteredData, state.dataIdField]
  );

  const columns = useMemo<ScientificColumnDef<Record<string, unknown>>[]>(
    () => [
      {
        id: 'select',
        size: 44,
        header: () => <SelectAllCheckbox ids={filteredIds} />,
        cell: ({ row }) => (
          <RowSelectCheckbox
            id={row.original[state.dataIdField] as string | number}
          />
        ),
      },
      ...state.columns,
    ],
    [filteredIds, state.columns, state.dataIdField]
  );

  return (
    <Box>
      <PageHeader
        // CUSTOMIZE: the title that displays at the top of the page
        pageTitle="Compare Data App"
        // CUSTOMIZE: the subtitle that displays underneath the title
        description="Description of this app section"
        actions={
          <Group gap="md">
            <Box>
              {/* CUSTOMIZE: the compare button text */}
              {state.selectedRows.length < 2 && (
                <Button
                  variant="outline"
                  disabled
                  data-testid="cpd-compare-button"
                >
                  Compare scenarios
                </Button>
              )}
              {state.selectedRows.length > 1 && (
                <AppLink to="/compare-data/compare">
                  <Button variant="filled" data-testid="cpd-compare-button">
                    Compare scenarios ({state.selectedRows.length})
                  </Button>
                </AppLink>
              )}
            </Box>
            <Box>
              <AppLink to="/compare-data/new">
                {/* CUSTOMIZE: the new button text */}
                <Button variant="filled" data-testid="cpd-new-button">
                  New scenario
                </Button>
              </AppLink>
            </Box>
          </Group>
        }
        className={classes.pageHeader}
      />
      <Container size="xl" className={classes.container}>
        <Paper shadow="none">
          <Group justify="flex-end" p="sm">
            <TextInput
              size="xs"
              placeholder="Search..."
              aria-label="Quick filter"
              leftSection={<IconSearch size={14} />}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
            />
          </Group>
          <ScientificDataGridV2 data={filteredData} columns={columns} />
        </Paper>
      </Container>
    </Box>
  );
}
