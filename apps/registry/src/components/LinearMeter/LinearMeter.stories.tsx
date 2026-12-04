import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinearMeter } from './LinearMeter';
import LinearMeterBasic from './examples/LinearMeterBasic';
import linearMeterBasicSource from './examples/LinearMeterBasic.tsx?raw';

const meta = {
  title: 'Components/LinearMeter',
  component: LinearMeter,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LinearMeter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <LinearMeterBasic />,
  parameters: {
    docs: {
      source: {
        code: linearMeterBasicSource,
      },
    },
  },
};
