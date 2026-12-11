import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from '@/components/FilterField';
import { FilterGroup } from './FilterGroup';

describe('FilterGroup', () => {
  it('renders the group label, toggles expansion, and displays active filter count', async () => {
    const user = userEvent.setup();

    render(
      <FilterContext
        activeFilters={[
          { field: 'category', value: ['A'], operator: 'contains-one-of' },
        ]}
      >
        <FilterGroup label="Basic Filters" groupId="basic">
          <FilterField
            label="Category"
            field="category"
            operator="contains-one-of"
            filterComponent="CheckboxList"
            filterProps={{
              options: [{ label: 'A', value: 'A' }],
            }}
          />
        </FilterGroup>
      </FilterContext>
    );

    expect(screen.getByText('Basic Filters')).toBeInTheDocument();
    expect(screen.getByText('1 active')).toBeInTheDocument();

    const summaryButton = screen.getByRole('button', {
      name: /Basic Filters/i,
    });
    expect(summaryButton).toHaveAttribute('aria-expanded', 'false');

    await user.click(summaryButton);
    expect(summaryButton).toHaveAttribute('aria-expanded', 'true');
  });
});
