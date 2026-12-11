import { ScientificDataGrid } from '@/components/ScientificDataGridV1';

const rows = [
  { id: 1, name: 'Sample A', value: 42, formula: 'H2O' },
  { id: 2, name: 'Sample B', value: 3.14159, formula: 'C6H12O6' },
  { id: 3, name: 'Sample C', value: 7.898989, formula: 'NaCl' },
  { id: 4, name: 'Sample D', value: null, formula: 'CO2' },
];

const columnsWithSigFigs = [
  { field: 'name', headerName: 'Name', width: 150 },
  { field: 'formula', headerName: 'Formula', width: 200, isFormula: true },
  {
    field: 'value',
    headerName: 'Value',
    width: 100,
    sigFigs: 4,
    type: 'number' as const,
    units: 'grams',
  },
];

export default function ScientificDataGridWithSigFigs() {
  return <ScientificDataGrid rows={rows} columns={columnsWithSigFigs} />;
}
