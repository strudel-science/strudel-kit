import { fireEvent, screen, waitFor } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { ArrayWithPopover } from './ArrayWithPopover';

describe('ArrayWithPopover', () => {
  it('renders chips for all provided values', () => {
    render(<ArrayWithPopover values={['Alpha', 'Beta', 'Gamma']} />);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    expect(screen.getByText('Gamma')).toBeInTheDocument();
  });

  it('opens and closes the popover on mouse enter and leave', async () => {
    render(<ArrayWithPopover values={['Alpha', 'Beta']} />);

    const target = screen.getByTestId('array-with-popover-target');

    fireEvent.mouseEnter(target);
    expect(document.getElementById('mouse-over-popover')).toBeInTheDocument();

    fireEvent.mouseLeave(target);
    await waitFor(() => {
      expect(
        document.getElementById('mouse-over-popover')
      ).not.toBeInTheDocument();
    });
  });
});
