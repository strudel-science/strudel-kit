import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from '@/components/ScientificDataGridV2';

interface Sample {
  id: number;
  name: string;
  value: number | null;
  formula: string;
}

const data: Sample[] = [
  { id: 1, name: 'Sample A', value: 42, formula: 'H2O' },
  { id: 2, name: 'Sample B', value: 3.14159, formula: 'C6H12O6' },
  { id: 3, name: 'Sample C', value: 7.898989, formula: 'NaCl' },
  { id: 4, name: 'Sample D', value: null, formula: 'CO2' },
];

const columns: ScientificColumnDef<Sample>[] = [
  { accessorKey: 'name', header: 'Name', size: 150 },
  { accessorKey: 'formula', header: 'Formula', size: 200, isFormula: true },
  {
    accessorKey: 'value',
    header: 'Value',
    size: 100,
    sigFigs: 4,
    type: 'number',
    units: 'grams',
  },
];

export default function ScientificDataGridV2WithSigFigs() {
  return <ScientificDataGridV2 data={data} columns={columns} />;
}
