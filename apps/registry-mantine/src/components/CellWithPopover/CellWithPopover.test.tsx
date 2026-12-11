import { fireEvent, screen, waitFor } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { CellWithPopover } from './CellWithPopover';

describe('CellWithPopover', () => {
  it('renders its children', () => {
    render(<CellWithPopover>Long cell content</CellWithPopover>);

    expect(screen.getByText('Long cell content')).toBeInTheDocument();
  });

  it('shows the popover on mouse enter and hides it on mouse leave', async () => {
    render(<CellWithPopover>Detailed text</CellWithPopover>);

    const contentEl = screen.getByText('Detailed text');
    fireEvent.mouseEnter(contentEl);
    expect(document.getElementById('mouse-over-popover')).toBeInTheDocument();
    expect(screen.getAllByText('Detailed text')).toHaveLength(2);

    fireEvent.mouseLeave(contentEl);
    await waitFor(() => {
      expect(
        document.getElementById('mouse-over-popover')
      ).not.toBeInTheDocument();
    });
  });
});
