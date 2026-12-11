import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { LinkCard } from './LinkCard';

describe('LinkCard', () => {
  it('renders label, description, image, and link attributes', () => {
    render(
      <LinkCard
        href="https://strudel.science"
        target="_blank"
        label="STRUDEL Docs"
        description="Learn how to build scientific web apps."
        image={<img src="/icon.png" alt="Docs icon" />}
      />
    );

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'https://strudel.science');
    expect(link).toHaveAttribute('target', '_blank');
    expect(screen.getByText('STRUDEL Docs')).toBeInTheDocument();
    expect(
      screen.getByText('Learn how to build scientific web apps.')
    ).toBeInTheDocument();
    expect(screen.getByAltText('Docs icon')).toBeInTheDocument();
  });
});
