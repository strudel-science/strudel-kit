import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from '@/components/FilterField';
import { Filters } from './Filters';

describe('Filters', () => {
  it('renders header, resets active filters, and triggers onClose', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <FilterContext
        activeFilters={[
          { field: 'category', value: ['A'], operator: 'contains-one-of' },
        ]}
      >
        <Filters header="Custom Filters" grouped={false} onClose={handleClose}>
          <FilterField
            label="Category"
            field="category"
            operator="contains-one-of"
            filterComponent="CheckboxList"
            filterProps={{
              options: [{ label: 'A', value: 'A' }],
            }}
          />
        </Filters>
      </FilterContext>
    );

    expect(screen.getByText('Custom Filters')).toBeInTheDocument();
    expect(screen.getByText('1 active')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.queryByText('1 active')).not.toBeInTheDocument();

    const closeButton = screen
      .getAllByRole('button')
      .find((btn) => btn.querySelector('[data-testid="CloseIcon"]'));
    expect(closeButton).toBeDefined();
    await user.click(closeButton!);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });
});
