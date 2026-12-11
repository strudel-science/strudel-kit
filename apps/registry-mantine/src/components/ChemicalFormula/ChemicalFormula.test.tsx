import { renderWithMantine as render } from '@/test/test-utils';
import { describe, expect, it } from 'vitest';
import { ChemicalFormula } from './ChemicalFormula';

describe('ChemicalFormula', () => {
  it('renders elements and subscripts for a chemical formula', () => {
    const { container } = render(<ChemicalFormula content="H2O" />);

    expect(container.querySelector('p')?.textContent).toBe('H2O');
    const subs = container.querySelectorAll('sub');
    expect(subs).toHaveLength(1);
    expect(subs[0].textContent).toBe('2');
  });

  it('handles formulas with parentheses and multiple subscripts', () => {
    const { container } = render(<ChemicalFormula content="Ca(OH)2" />);

    expect(container.querySelector('p')?.textContent).toBe('Ca(OH)2');
    const subs = Array.from(container.querySelectorAll('sub')).map(
      (el) => el.textContent
    );
    expect(subs).toEqual(['2']);
  });
});
