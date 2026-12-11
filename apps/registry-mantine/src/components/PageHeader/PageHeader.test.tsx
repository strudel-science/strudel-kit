import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { PageHeader } from './PageHeader';

describe('PageHeader', () => {
  it('renders page title, breadcrumb title, description, and actions', () => {
    render(
      <PageHeader
        pageTitle="Explore Data"
        breadcrumbTitle="Explore"
        description="Browse and filter datasets."
        actions={<button>Export</button>}
      />
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Explore Data' })
    ).toBeInTheDocument();
    expect(screen.getByText('Explore')).toBeInTheDocument();
    expect(screen.getByText('Browse and filter datasets.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
  });
});
