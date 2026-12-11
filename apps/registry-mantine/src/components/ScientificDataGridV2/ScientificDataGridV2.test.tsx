import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import {
  ScientificColumnDef,
  ScientificDataGridV2,
} from './ScientificDataGridV2';

interface Row {
  id: number;
  formula: string;
  density: number | null;
  energy?: number;
  tags: string[];
  notes?: string;
}

const COLUMNS: ScientificColumnDef<Row>[] = [
  { accessorKey: 'formula', header: 'Formula', isFormula: true, size: 120 },
  {
    accessorKey: 'density',
    header: 'Density',
    type: 'number',
    units: 'g/cm³',
    decimals: 2,
    size: 120,
  },
  {
    accessorKey: 'energy',
    header: 'Energy',
    type: 'number',
    units: 'eV',
    sigFigs: 3,
    size: 120,
  },
  { accessorKey: 'tags', header: 'Tags', size: 150 },
  { accessorKey: 'notes', header: 'Notes', hasPopover: true, size: 150 },
];

const DATA: Row[] = [
  {
    id: 1,
    formula: 'H2O',
    density: 1.0,
    energy: 12.3456,
    tags: ['liquid', 'polar'],
    notes: 'Water molecule at room temperature',
  },
  {
    id: 2,
    formula: 'CO2',
    density: 0.00198,
    energy: 0.004567,
    tags: ['gas'],
    notes: 'Carbon dioxide',
  },
  {
    id: 3,
    formula: 'NaCl',
    density: null,
    energy: 0,
    tags: ['solid'],
    notes: 'Table salt',
  },
];

describe('ScientificDataGridV2', () => {
  it('renders headers with units, formatted numbers, formulas, popovers, and array chips', () => {
    render(<ScientificDataGridV2 data={DATA} columns={COLUMNS} />);

    expect(screen.getByText('Formula')).toBeInTheDocument();
    expect(screen.getByText('Density')).toBeInTheDocument();
    expect(screen.getByText('g/cm³')).toBeInTheDocument();
    expect(screen.getByText('Energy')).toBeInTheDocument();
    expect(screen.getByText('eV')).toBeInTheDocument();

    // decimals formatting
    expect(screen.getByText('1.00')).toBeInTheDocument();
    expect(screen.getByText('> 0.01')).toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();

    // sigFigs formatting
    expect(screen.getByText('12.3')).toBeInTheDocument();
    expect(screen.getByText('0.00457')).toBeInTheDocument();

    // array popover chips
    expect(screen.getByText('liquid')).toBeInTheDocument();
    expect(screen.getByText('polar')).toBeInTheDocument();

    // cell with popover
    expect(
      screen.getByText('Water molecule at room temperature')
    ).toBeInTheDocument();
  });

  it('respects custom cell and header renderers', () => {
    const customColumns: ScientificColumnDef<Row>[] = [
      {
        accessorKey: 'formula',
        header: () => <span>Custom Header</span>,
        cell: ({ getValue }) => <span>Custom: {String(getValue())}</span>,
      },
    ];

    render(<ScientificDataGridV2 data={[DATA[0]]} columns={customColumns} />);

    expect(screen.getByText('Custom Header')).toBeInTheDocument();
    expect(screen.getByText('Custom: H2O')).toBeInTheDocument();
  });
});
