import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderTaskFlow } from '@/test/test-utils';

describe('The Compare Data Task Flow', () => {
  it('successfully loads', async () => {
    await renderTaskFlow('/compare-data');

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Compare Data');
  });

  it('selects two rows and compares them', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/compare-data');

    // Wait for table rows with selection checkboxes to load
    const checkboxes = await waitFor(() => {
      const boxes = screen.getAllByRole('checkbox');
      expect(boxes.length).toBeGreaterThan(2);
      return boxes;
    });

    await user.click(checkboxes[1]);
    expect(screen.getByTestId('cpd-compare-button')).toBeDisabled();

    await user.click(checkboxes[2]);
    const compareButton = screen.getByTestId('cpd-compare-button');
    expect(compareButton).toBeEnabled();
    expect(compareButton).toHaveTextContent(/Compare Scenarios \(2\)/i);

    await user.click(compareButton);

    await waitFor(() => {
      expect(screen.getAllByRole('columnheader')).toHaveLength(3);
    });
  });

  it('opens the new item page and closes it', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/compare-data');

    const newButton = await screen.findByTestId('cpd-new-button');
    await user.click(newButton);

    expect(await screen.findByTestId('cpd-cancel-button')).toBeInTheDocument();
    const saveButton = screen.getByTestId('cpd-save-button');
    await user.click(saveButton);

    expect(
      await screen.findByTestId('cpd-compare-button')
    ).toBeInTheDocument();
  });
});
