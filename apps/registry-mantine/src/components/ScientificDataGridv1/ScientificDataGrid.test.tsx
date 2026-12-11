import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import {
  ScientificDataGrid,
  ScientificDataGridColDef,
} from './ScientificDataGrid';

const COLUMNS: ScientificDataGridColDef[] = [
  { field: 'formula', headerName: 'Formula', isFormula: true, width: 120 },
  {
    field: 'density',
    headerName: 'Density',
    type: 'number',
    units: 'g/cm³',
    decimals: 2,
    width: 120,
  },
  { field: 'tags', headerName: 'Tags', width: 150 },
];

const ROWS = [
  { id: 1, formula: 'H2O', density: 1.0, tags: ['liquid', 'polar'] },
  { id: 2, formula: 'CO2', density: 0.00198, tags: ['gas'] },
];

describe('ScientificDataGrid', () => {
  it('renders column headers with units, formatted numbers, formulas, and array chips', () => {
    render(<ScientificDataGrid rows={ROWS} columns={COLUMNS} />);

    expect(screen.getByText('Formula')).toBeInTheDocument();
    expect(screen.getByText('Density')).toBeInTheDocument();
    expect(screen.getByText('g/cm³')).toBeInTheDocument();
    expect(screen.getByText('1.00')).toBeInTheDocument();
    expect(screen.getByText('> 0.01')).toBeInTheDocument();
    expect(screen.getByText('liquid')).toBeInTheDocument();
    expect(screen.getByText('polar')).toBeInTheDocument();
  });
});
