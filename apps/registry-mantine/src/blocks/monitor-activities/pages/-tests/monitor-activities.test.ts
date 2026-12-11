import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderTaskFlow } from '@/test/test-utils';

describe('The Monitor Activities Task Flow', () => {
  it('successfully loads', async () => {
    await renderTaskFlow('/monitor-activities');

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Experiments');
  });

  it('drills into a row and shows details', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/monitor-activities');

    await waitFor(() => {
      expect(screen.getAllByRole('columnheader')).toHaveLength(4);
    });

    const dataRows = await waitFor(() => {
      const rows = document.querySelectorAll(
        '[data-testid="scientific-data-grid-row"]'
      );
      expect(rows.length).toBeGreaterThan(1);
      return rows;
    });

    await user.click(dataRows[1]);

    expect(await screen.findByTestId('mna-back-button')).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.getAllByRole('columnheader')).toHaveLength(3);
    });
    expect(
      screen.getByRole('heading', { level: 2, name: 'Notes' })
    ).toBeInTheDocument();
    expect(screen.getByTestId('echarts-chart')).toBeInTheDocument();
  });

  it('drills into a row and goes back', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/monitor-activities');

    const dataRows = await waitFor(() => {
      const rows = document.querySelectorAll(
        '[data-testid="scientific-data-grid-row"]'
      );
      expect(rows.length).toBeGreaterThan(1);
      return rows;
    });

    await user.click(dataRows[1]);

    const backButton = await screen.findByTestId('mna-back-button');
    await user.click(backButton);

    await waitFor(() => {
      expect(screen.getAllByRole('columnheader')).toHaveLength(4);
    });
  });
});
