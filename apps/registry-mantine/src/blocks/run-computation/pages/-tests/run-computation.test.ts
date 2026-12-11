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
      const steps = document.querySelectorAll('.mantine-Stepper-step');
      expect(steps).toHaveLength(3);
      expect(steps[0]).toHaveAttribute('data-progress', 'true');
      expect(steps[1]).not.toHaveAttribute('data-progress');
      expect(steps[1]).not.toHaveAttribute('data-completed');
      expect(steps[2]).not.toHaveAttribute('data-progress');
      expect(steps[2]).not.toHaveAttribute('data-completed');
    });

    await user.click(screen.getByTestId('rnc-settings-next-button'));
    await user.click(await screen.findByTestId('rnc-run-button'));

    expect(
      await screen.findByRole('heading', { level: 2, name: /Running/i })
    ).toBeInTheDocument();

    const stepsRunning = document.querySelectorAll('.mantine-Stepper-step');
    expect(stepsRunning[0]).toHaveAttribute('data-completed', 'true');
    expect(stepsRunning[1]).toHaveAttribute('data-progress', 'true');
    expect(stepsRunning[2]).not.toHaveAttribute('data-progress');
    expect(stepsRunning[2]).not.toHaveAttribute('data-completed');

    const resultsButton = await screen.findByTestId(
      'rnc-results-button',
      {},
      { timeout: 5000 }
    );
    await user.click(resultsButton);

    await waitFor(() => {
      const stepsResults = document.querySelectorAll('.mantine-Stepper-step');
      expect(stepsResults[0]).toHaveAttribute('data-completed', 'true');
      expect(stepsResults[1]).toHaveAttribute('data-completed', 'true');
      expect(stepsResults[2]).toHaveAttribute('data-progress', 'true');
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
      const steps = document.querySelectorAll('.mantine-Stepper-step');
      expect(steps[0]).toHaveAttribute('data-progress', 'true');
      expect(steps[1]).not.toHaveAttribute('data-progress');
      expect(steps[2]).not.toHaveAttribute('data-progress');
    });

    await user.click(screen.getByTestId('rnc-list-link'));
    expect(await screen.findByTestId('rnc-new-button')).toBeInTheDocument();
  });
});
