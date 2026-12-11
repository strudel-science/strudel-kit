import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { ImageWrapper } from './ImageWrapper';

describe('ImageWrapper', () => {
  it('applies relative-height class when height is provided', () => {
    render(
      <ImageWrapper height={50}>
        <img src="/logo.png" alt="Logo" />
      </ImageWrapper>
    );

    const img = screen.getByAltText('Logo');
    expect(img).toBeInTheDocument();
    expect(img).toHaveClass('relative-height');
  });

  it('applies relative-width class when width is provided', () => {
    render(
      <ImageWrapper width={120}>
        <img src="/banner.png" alt="Banner" />
      </ImageWrapper>
    );

    const img = screen.getByAltText('Banner');
    expect(img).toHaveClass('relative-width');
  });
});
