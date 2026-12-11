import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderTaskFlow } from '@/test/test-utils';

describe('The Run Computation Task Flow', () => {
  it('successfully loads', async () => {
    await renderTaskFlow('/run-computation');

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Scenario List');
  });

  it('runs a new computation', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/run-computation');

    await user.click(await screen.findByTestId('rnc-new-button'));
    await user.click(await screen.findByTestId('rnc-create-button'));

    await waitFor(() => {
      const stepLabels = document.querySelectorAll('.MuiStepLabel-label');
      expect(stepLabels).toHaveLength(3);
      expect(stepLabels[0]).toHaveClass('Mui-active');
      expect(stepLabels[1]).toHaveClass('Mui-disabled');
      expect(stepLabels[2]).toHaveClass('Mui-disabled');
    });

    await user.click(screen.getByTestId('rnc-settings-next-button'));
    await user.click(await screen.findByTestId('rnc-run-button'));

    expect(
      await screen.findByRole('heading', { level: 2, name: /Running/i })
    ).toBeInTheDocument();

    const stepLabelsRunning = document.querySelectorAll('.MuiStepLabel-label');
    expect(stepLabelsRunning[0]).toHaveClass('Mui-completed');
    expect(stepLabelsRunning[1]).toHaveClass('Mui-active');
    expect(stepLabelsRunning[2]).toHaveClass('Mui-disabled');

    const resultsButton = await screen.findByTestId(
      'rnc-results-button',
      {},
      { timeout: 5000 }
    );
    await user.click(resultsButton);

    await waitFor(() => {
      const stepLabelsResults = document.querySelectorAll(
        '.MuiStepLabel-label'
      );
      expect(stepLabelsResults[0]).toHaveClass('Mui-completed');
      expect(stepLabelsResults[1]).toHaveClass('Mui-completed');
      expect(stepLabelsResults[2]).toHaveClass('Mui-active');
    });

    await waitFor(() => {
      const charts = screen.getAllByTestId('echarts-chart');
      expect(charts).toHaveLength(2);
      expect(charts[0]).toHaveAttribute('data-series-count', '2');
      expect(charts[1]).toHaveAttribute('data-series-count', '2');
    });
  }, 10000);

  it('goes back to the scenario list', async () => {
    const user = userEvent.setup();
    await renderTaskFlow('/run-computation');

    await user.click(await screen.findByTestId('rnc-new-button'));
    await user.click(await screen.findByTestId('rnc-create-button'));

    await waitFor(() => {
      const stepLabels = document.querySelectorAll('.MuiStepLabel-label');
      expect(stepLabels[0]).toHaveClass('Mui-active');
      expect(stepLabels[1]).toHaveClass('Mui-disabled');
      expect(stepLabels[2]).toHaveClass('Mui-disabled');
    });

    await user.click(screen.getByTestId('rnc-list-link'));
    expect(await screen.findByTestId('rnc-new-button')).toBeInTheDocument();
  });
});
