import { screen } from '@testing-library/react';
import { renderWithMantine as render } from '@/test/test-utils';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CheckboxList } from './CheckboxList';

const OPTIONS = [
  { label: 'Option A', value: 'a' },
  { label: 'Option B', value: 'b' },
  { label: 'Option C', value: 'c' },
];

describe('CheckboxList', () => {
  it('renders all checkbox options with initial checked state', () => {
    render(<CheckboxList options={OPTIONS} values={['a']} />);

    expect(screen.getByLabelText('Option A')).toBeChecked();
    expect(screen.getByLabelText('Option B')).not.toBeChecked();
    expect(screen.getByLabelText('Option C')).not.toBeChecked();
  });

  it('calls onChange with updated values when checkboxes are toggled', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <CheckboxList options={OPTIONS} values={['a']} onChange={handleChange} />
    );

    await user.click(screen.getByLabelText('Option B'));
    expect(handleChange).toHaveBeenCalledWith(['a', 'b']);

    await user.click(screen.getByLabelText('Option A'));
    expect(handleChange).toHaveBeenCalledWith(null);
  });

  it('manages selection internally when onChange is not provided', async () => {
    const user = userEvent.setup();

    render(<CheckboxList options={OPTIONS} values={null} />);

    const checkboxA = screen.getByLabelText('Option A');
    expect(checkboxA).not.toBeChecked();

    await user.click(checkboxA);
    expect(checkboxA).toBeChecked();

    await user.click(checkboxA);
    expect(checkboxA).not.toBeChecked();
  });
});
