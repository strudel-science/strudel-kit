import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { FilterContext } from './FilterContext';
import { useFilters } from './useFilters';

function FilterConsumer() {
  const { activeFilters, expandedGroup, dispatch } = useFilters();
  return (
    <div>
      <div data-testid="filter-count">{activeFilters.length}</div>
      <div data-testid="expanded-group">{String(expandedGroup)}</div>
      <button
        onClick={() =>
          dispatch({
            type: 'SET_FILTER',
            payload: {
              field: 'category',
              value: ['A'],
              operator: 'contains-one-of',
            },
          })
        }
      >
        Set Filter
      </button>
      <button
        onClick={() =>
          dispatch({
            type: 'SET_FILTER',
            payload: {
              field: 'category',
              value: null,
              operator: 'contains-one-of',
            },
          })
        }
      >
        Clear Filter
      </button>
      <button
        onClick={() =>
          dispatch({ type: 'SET_EXPANDED_GROUP', payload: 'group-1' })
        }
      >
        Expand Group
      </button>
    </div>
  );
}

describe('FilterContext', () => {
  it('provides filter state and updates via dispatch', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(
      <FilterContext onChange={onChange}>
        <FilterConsumer />
      </FilterContext>
    );

    expect(screen.getByTestId('filter-count')).toHaveTextContent('0');
    expect(screen.getByTestId('expanded-group')).toHaveTextContent('false');

    await user.click(screen.getByRole('button', { name: 'Set Filter' }));
    expect(screen.getByTestId('filter-count')).toHaveTextContent('1');
    expect(onChange).toHaveBeenLastCalledWith([
      { field: 'category', value: ['A'], operator: 'contains-one-of' },
    ]);

    await user.click(screen.getByRole('button', { name: 'Clear Filter' }));
    expect(screen.getByTestId('filter-count')).toHaveTextContent('0');

    await user.click(screen.getByRole('button', { name: 'Expand Group' }));
    expect(screen.getByTestId('expanded-group')).toHaveTextContent('group-1');
  });

  it('throws when useFilters is called outside FilterContext', () => {
    const consoleError = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    expect(() => render(<FilterConsumer />)).toThrow(
      'useFilters must be used within a FilterContext'
    );
    consoleError.mockRestore();
  });
});
