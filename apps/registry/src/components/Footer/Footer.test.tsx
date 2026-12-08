import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/test-utils';
import { Footer } from './Footer';

describe('Footer', () => {
  it('renders home link, project description, and STRUDEL logo', async () => {
    renderWithRouter(<Footer />);

    expect(
      await screen.findByRole('link', { name: 'Home' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Describe your project, place a copyright statement/i)
    ).toBeInTheDocument();
    expect(screen.getByAltText('STRUDEL logo')).toBeInTheDocument();
  });
});
