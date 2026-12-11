import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/test-utils';
import { Layout } from './Layout';

describe('Layout', () => {
  it('renders TopBar, children content, and Footer', async () => {
    renderWithRouter(
      <Layout>
        <main>Main Content Area</main>
      </Layout>
    );

    expect(await screen.findByText('My Project')).toBeInTheDocument();
    expect(screen.getByText('Main Content Area')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });
});
