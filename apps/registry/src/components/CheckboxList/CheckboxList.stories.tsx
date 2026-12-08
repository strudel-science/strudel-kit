import type { Meta, StoryObj } from '@storybook/react-vite';
import { CheckboxList } from './CheckboxList';
import CheckboxListBasic from './examples/CheckboxListBasic';
import checkboxListBasicSource from './examples/CheckboxListBasic.tsx?raw';

const meta = {
  title: 'Components/CheckboxList',
  component: CheckboxList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CheckboxList>;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => <CheckboxListBasic />,
  parameters: {
    docs: {
      source: {
        code: checkboxListBasicSource,
      },
    },
  },
};
