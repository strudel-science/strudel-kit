import type { Meta, StoryObj } from '@storybook/react-vite';
import { ArrayWithPopover } from './ArrayWithPopover';
import ArrayWithPopoverBasic from './examples/ArrayWithPopoverBasic';
import ArrayWithPopoverBasicSource from './examples/ArrayWithPopoverBasic.tsx?raw';

const meta = {
  title: 'Components/ArrayWithPopover',
  component: ArrayWithPopover,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ArrayWithPopover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <ArrayWithPopoverBasic />,
  args: { values: [] },
  parameters: {
    docs: {
      source: {
        code: ArrayWithPopoverBasicSource,
      },
    },
  },
};
