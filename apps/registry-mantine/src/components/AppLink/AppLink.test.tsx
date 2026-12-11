import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/test-utils';
import { AppLink } from './AppLink';

describe('AppLink', () => {
  it('renders a link with the expected text and href', async () => {
    renderWithRouter(<AppLink to="/">Go Home</AppLink>);

    const link = await screen.findByRole('link', { name: 'Go Home' });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute('href', '/');
  });
});
