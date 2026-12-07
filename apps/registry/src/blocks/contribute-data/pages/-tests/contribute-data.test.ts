import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderTaskFlow } from '@/test/test-utils';

describe('The Contribute Data Task Flow', () => {
  it('successfully loads', async () => {
    await renderTaskFlow('/contribute-data');

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Register');
  });

  it(
    'publishes a new dataset',
    async () => {
      const user = userEvent.setup();
      await renderTaskFlow('/contribute-data');

      await user.click(await screen.findByTestId('ctd-submit-button'));
      await user.click(await screen.findByTestId('ctd-new-button'));

      const headings = await screen.findAllByRole('heading', { level: 2 });
      expect(headings[0]).toHaveTextContent('Metadata');
      expect(headings[1]).toHaveTextContent('Dataset Files');

      await user.click(screen.getByTestId('ctd-save-button'));

      expect(await screen.findByRole('alert')).toBeInTheDocument();
      expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(2);

      await user.click(screen.getByTestId('ctd-checks-button'));

      const publishButton = await screen.findByTestId(
        'ctd-publish-button',
        {},
        { timeout: 7000 }
      );
      await user.click(publishButton);

      expect(await screen.findByTestId('ctd-new-button')).toBeInTheDocument();
    },
    10000
  );

  it('edits and cancels a dataset', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/contribute-data');

    await user.click(await screen.findByTestId('ctd-submit-button'));
    await user.click(await screen.findByTestId('ctd-new-button'));
    await user.click(await screen.findByTestId('ctd-save-button'));
    await user.click(await screen.findByTestId('ctd-edit-button'));
    await user.click(await screen.findByTestId('ctd-cancel-button'));

    await waitFor(() => {
      expect(screen.getByTestId('ctd-new-button')).toBeInTheDocument();
    });
  });
});
