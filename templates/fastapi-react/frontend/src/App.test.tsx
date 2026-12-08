import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('renders the home page', async () => {
    render(<App />);
    const strudelText = await screen.findAllByText('STRUDEL', { exact: false });
    expect(strudelText.length).toBeGreaterThan(0);
  });
});
