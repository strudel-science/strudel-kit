import type { Meta, StoryObj } from '@storybook/react-vite';
import { CellWithPopover } from './CellWithPopover';
import CellWithPopoverBasic from './examples/CellWithPopoverBasic';
import cellWithPopoverBasicSource from './examples/CellWithPopoverBasic.tsx?raw';

const meta = {
  title: 'Components/CellWithPopover',
  component: CellWithPopover,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof CellWithPopover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <CellWithPopoverBasic />,
  parameters: {
    docs: {
      source: {
        code: cellWithPopoverBasicSource,
      },
    },
  },
};
