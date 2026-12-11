import type { Meta, StoryObj } from '@storybook/react-vite';
import { LabelValueTable } from './LabelValueTable';
import LabelValueTableBasic from './examples/LabelValueTableBasic';
import labelValueTableBasicSource from './examples/LabelValueTableBasic.tsx?raw';
import LabelValueTableWithLabelWidth from './examples/LabelValueTableWithLabelWidth';
import labelValueTableWithLabelWidthSource from './examples/LabelValueTableWithLabelWidth.tsx?raw';

const meta = {
  title: 'Components/LabelValueTable',
  component: LabelValueTable,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof LabelValueTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <LabelValueTableBasic />,
  parameters: {
    docs: {
      source: {
        code: labelValueTableBasicSource,
      },
    },
  },
};

export const WithLabelWidth: Story = {
  render: () => <LabelValueTableWithLabelWidth />,
  parameters: {
    docs: {
      source: {
        code: labelValueTableWithLabelWidthSource,
      },
    },
  },
};
