import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { LabelValueTable } from './LabelValueTable';

describe('LabelValueTable', () => {
  it('renders label-value rows in a table', () => {
    render(
      <LabelValueTable
        rows={[
          { label: 'Formula', value: 'H2O' },
          { label: 'Density', value: '1.0 g/cm³' },
        ]}
      />
    );

    expect(
      screen.getByRole('table', { name: 'label value table' })
    ).toBeInTheDocument();
    expect(screen.getByText('Formula')).toBeInTheDocument();
    expect(screen.getByText('H2O')).toBeInTheDocument();
    expect(screen.getByText('Density')).toBeInTheDocument();
    expect(screen.getByText('1.0 g/cm³')).toBeInTheDocument();
  });
});
