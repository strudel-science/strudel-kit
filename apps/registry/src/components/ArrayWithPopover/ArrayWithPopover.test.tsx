import { fireEvent, render, screen, waitFor } from '@testing-library/react';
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

    const firstChip = screen.getByText('Alpha');
    const stack = firstChip.closest('.MuiStack-root');
    expect(stack).not.toBeNull();

    fireEvent.mouseEnter(stack!);
    expect(document.getElementById('mouse-over-popover')).toBeInTheDocument();

    fireEvent.mouseLeave(stack!);
    await waitFor(() => {
      expect(
        document.getElementById('mouse-over-popover')
      ).not.toBeInTheDocument();
    });
  });
});
