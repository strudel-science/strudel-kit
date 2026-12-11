import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { FilterContext } from '@/components/FilterContext';
import { FilterConfig } from '@/lib/filters.types';
import { FiltersPanel } from './FiltersPanel';

const FILTER_CONFIGS: FilterConfig[] = [
  {
    field: 'method',
    label: 'Discovery Method',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        { label: 'Transit', value: 'Transit' },
        { label: 'Imaging', value: 'Imaging' },
      ],
    },
  },
  {
    field: 'mass',
    label: 'Mass',
    units: 'Earth Masses',
    operator: 'between-inclusive',
    filterComponent: 'RangeSlider',
    filterProps: { min: 0, max: 500 },
  },
];

describe('FiltersPanel', () => {
  it('renders filter fields from filterConfigs', () => {
    render(
      <FilterContext>
        <FiltersPanel filterConfigs={FILTER_CONFIGS} />
      </FilterContext>
    );

    expect(screen.getByText('Filters')).toBeInTheDocument();
    expect(screen.getByText('Discovery Method')).toBeInTheDocument();
    expect(screen.getByLabelText('Transit')).toBeInTheDocument();
    expect(screen.getByLabelText('Imaging')).toBeInTheDocument();
    expect(screen.getByText('Mass')).toBeInTheDocument();
    expect(screen.getByText('(Earth Masses)')).toBeInTheDocument();
  });
});
