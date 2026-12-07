import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderTaskFlow } from '@/test/test-utils';

describe('The Explore Data Task Flow', () => {
  it('successfully loads', async () => {
    await renderTaskFlow('/explore-data');

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Explore Data');
  });

  it('filters by checkbox', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/explore-data');

    // Wait for initial data rows to load
    await waitFor(() => {
      expect(screen.getAllByRole('gridcell').length).toBeGreaterThan(0);
    });

    await user.click(screen.getByLabelText('Astrometry'));

    expect(await screen.findByText(/of 1\b/)).toBeInTheDocument();
  });

  it('opens the preview panel', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/explore-data');

    const cells = await waitFor(() => {
      const gridCells = screen.getAllByRole('gridcell');
      expect(gridCells.length).toBeGreaterThan(0);
      return gridCells;
    });

    await user.click(cells[0]);

    expect(await screen.findByText('Property Group 1')).toBeInTheDocument();
  });
});
