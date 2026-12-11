import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';

interface SampleWithArray {
  id: number;
  name: string;
  value: string[] | null;
  description: string;
}

const data: SampleWithArray[] = [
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

const columns: ScientificColumnDef<SampleWithArray>[] = [
  { accessorKey: 'name', header: 'Name', size: 150 },
  {
    accessorKey: 'description',
    header: 'Description',
    size: 200,
    hasPopover: true,
  },
  { accessorKey: 'value', header: 'Value', size: 100, hasPopover: true },
];

export default function ScientificDataGridV2WithPopovers() {
  return <ScientificDataGridV2 data={data} columns={columns} />;
}
