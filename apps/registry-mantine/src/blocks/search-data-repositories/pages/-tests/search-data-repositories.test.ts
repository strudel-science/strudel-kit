import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderTaskFlow } from '@/test/test-utils';

describe('The Search Data Repositories Task Flow', () => {
  it('successfully loads', async () => {
    await renderTaskFlow('/search-data-repositories');

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Search Data Repositories');
  });

  it('filters by checkbox', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/search-data-repositories');

    await waitFor(() => {
      expect(
        screen.getAllByTestId('sdr-data-list-card').length
      ).toBeGreaterThan(0);
    });

    await user.click(screen.getByLabelText('Floods'));

    await waitFor(() => {
      expect(screen.getAllByTestId('sdr-data-list-card')).toHaveLength(3);
    });
  });

  it('opens the preview panel', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/search-data-repositories');

    const cards = await waitFor(() => {
      const listCards = screen.getAllByTestId('sdr-data-list-card');
      expect(listCards.length).toBeGreaterThan(0);
      return listCards;
    });

    await user.click(cards[0]);

    await waitFor(() => {
      expect(
        screen.getAllByText(/Data from Decadal Change/).length
      ).toBeGreaterThanOrEqual(2);
    });
  });
});
