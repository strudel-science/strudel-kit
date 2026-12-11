import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { a11yProps, TabPanel } from './TabPanel';

describe('TabPanel', () => {
  it('renders children only when value matches index', () => {
    const { rerender } = render(
      <TabPanel value={0} index={0}>
        Active Tab Content
      </TabPanel>
    );

    const panel = screen.getByRole('tabpanel');
    expect(panel).toBeVisible();
    expect(screen.getByText('Active Tab Content')).toBeInTheDocument();

    rerender(
      <TabPanel value={1} index={0}>
        Active Tab Content
      </TabPanel>
    );

    expect(screen.queryByText('Active Tab Content')).not.toBeInTheDocument();
    expect(screen.getByRole('tabpanel', { hidden: true })).toHaveAttribute(
      'hidden'
    );
  });

  it('generates expected accessibility props via a11yProps', () => {
    expect(a11yProps(2)).toEqual({
      id: 'simple-tab-2',
      'aria-controls': 'simple-tabpanel-2',
    });
  });
});
