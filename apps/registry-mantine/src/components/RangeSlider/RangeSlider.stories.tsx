import type { Meta, StoryObj } from '@storybook/react-vite';
import { RangeSlider } from './RangeSlider';
import RangeSliderBasic from './examples/RangeSliderBasic';
import rangeSliderBasicSource from './examples/RangeSliderBasic.tsx?raw';

const meta = {
  title: 'Components/RangeSlider',
  component: RangeSlider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof RangeSlider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <RangeSliderBasic />,
  parameters: {
    docs: {
      source: {
        code: rangeSliderBasicSource,
      },
    },
  },
};
