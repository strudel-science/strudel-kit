import { ScientificDataGrid } from '@/components/ScientificDataGrid';

const rowsWithArray = [
  {
    id: 1,
    name: 'Sample A',
    value: ['red', 'blue', 'green'],
    description: 'Amet labore tempor Lorem nulla ad amet ex mollit Lorem est.',
  },
  {
    id: 2,
    name: 'Sample B',
    value: ['red', 'yellow', 'orange', 'green'],
    description:
      'Labore ullamco cupidatat velit tempor elit ullamco consequat aliqua tempor incididunt Lorem irure.',
  },
  {
    id: 3,
    name: 'Sample C',
    value: null,
    description:
      'Eu sint est do reprehenderit irure reprehenderit anim non ad eiusmod dolor.',
  },
  {
    id: 4,
    name: 'Sample D',
    value: ['pink', 'purple', 'gold', 'crimson', 'silver'],
    description: 'Veniam proident cillum nisi ea reprehenderit dolor culpa et.',
  },
];

const columnsWithArray = [
  { field: 'name', headerName: 'Name', width: 150 },
  {
    field: 'description',
    headerName: 'Description',
    width: 200,
    hasPopover: true,
  },
  { field: 'value', headerName: 'Value', width: 100, hasPopover: true },
];

export default function ScientificDataGridWithPopovers() {
  return (
    <ScientificDataGrid rows={rowsWithArray} columns={columnsWithArray} />
  );
}
