import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from './FilterField';

describe('FilterField', () => {
  it('renders a CheckboxList filter and updates active state', async () => {
    const user = userEvent.setup();

    render(
      <FilterContext>
        <FilterField
          label="Category"
          field="category"
          units="type"
          operator="contains-one-of"
          filterComponent="CheckboxList"
          filterProps={{
            options: [
              { label: 'First', value: 'first' },
              { label: 'Second', value: 'second' },
            ],
          }}
        />
      </FilterContext>
    );

    expect(screen.getByText('Category')).toBeInTheDocument();
    expect(screen.getByText('(type)')).toBeInTheDocument();

    const firstCheckbox = screen.getByLabelText('First');
    await user.click(firstCheckbox);
    expect(firstCheckbox).toBeChecked();

    // Clicking the header label cancels/clears the active filter
    await user.click(screen.getByText('Category'));
    expect(firstCheckbox).not.toBeChecked();
  });

  it('renders a TextField filter and accepts input', async () => {
    const user = userEvent.setup();

    render(
      <FilterContext>
        <FilterField
          label="Search Term"
          field="search"
          operator="contains"
          filterComponent="TextField"
          filterProps={{ placeholder: 'Type here' }}
        />
      </FilterContext>
    );

    const input = screen.getByPlaceholderText('Type here');
    await user.type(input, 'mars');
    expect(input).toHaveValue('mars');
  });

  it('renders a RangeSlider filter', () => {
    render(
      <FilterContext>
        <FilterField
          label="Mass"
          field="mass"
          operator="between-inclusive"
          filterComponent="RangeSlider"
          filterProps={{ min: 0, max: 100 }}
        />
      </FilterContext>
    );

    expect(screen.getByText('Mass')).toBeInTheDocument();
    expect(screen.getAllByRole('slider')).toHaveLength(2);
  });
});
