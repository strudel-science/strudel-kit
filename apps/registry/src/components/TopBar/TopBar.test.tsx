import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderWithRouter } from '@/test/test-utils';
import { TopBar } from './TopBar';

describe('TopBar', () => {
  it('renders logo, project title, and account button', async () => {
    renderWithRouter(<TopBar />);

    expect(await screen.findByText('My Project')).toBeInTheDocument();
    expect(screen.getByAltText('STRUDEL logo')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });
});
