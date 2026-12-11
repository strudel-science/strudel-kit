import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { RangeSlider } from './RangeSlider';

describe('RangeSlider', () => {
  it('renders a two-thumb range slider with min and max bounds and marks', () => {
    render(<RangeSlider min={10} max={200} />);

    const sliders = screen.getAllByRole('slider');
    expect(sliders).toHaveLength(2);
    expect(sliders[0]).toHaveAttribute('aria-valuemin', '10');
    expect(sliders[0]).toHaveAttribute('aria-valuemax', '200');
    expect(sliders[0]).toHaveAttribute('aria-valuenow', '10');
    expect(sliders[1]).toHaveAttribute('aria-valuenow', '200');
    expect(screen.getByText('10')).toBeInTheDocument();
    expect(screen.getByText('200')).toBeInTheDocument();
  });
});
