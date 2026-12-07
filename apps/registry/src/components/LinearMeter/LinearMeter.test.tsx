import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LinearMeter } from './LinearMeter';

describe('LinearMeter', () => {
  it('renders a determinate progressbar with the provided value', () => {
    render(<LinearMeter value={65} />);

    const progressbar = screen.getByRole('progressbar');
    expect(progressbar).toBeInTheDocument();
    expect(progressbar).toHaveAttribute('aria-valuenow', '65');
  });
});
