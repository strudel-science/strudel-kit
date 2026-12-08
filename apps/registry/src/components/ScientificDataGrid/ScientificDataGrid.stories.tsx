import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScientificDataGrid } from './ScientificDataGrid';
import ScientificDataGridBasic from './examples/ScientificDataGridBasic';
import scientificDataGridBasicSource from './examples/ScientificDataGridBasic.tsx?raw';
import ScientificDataGridWithSigFigs from './examples/ScientificDataGridWithSigFigs';
import scientificDataGridWithSigFigsSource from './examples/ScientificDataGridWithSigFigs.tsx?raw';
import ScientificDataGridWithPopovers from './examples/ScientificDataGridWithPopovers';
import scientificDataGridWithPopoversSource from './examples/ScientificDataGridWithPopovers.tsx?raw';

const meta = {
  title: 'Components/ScientificDataGrid',
  component: ScientificDataGrid,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ScientificDataGrid>;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => <ScientificDataGridBasic />,
  parameters: {
    docs: {
      source: {
        code: scientificDataGridBasicSource,
      },
    },
  },
};

export const WithSigFigs: Story = {
  render: () => <ScientificDataGridWithSigFigs />,
  parameters: {
    docs: {
      source: {
        code: scientificDataGridWithSigFigsSource,
      },
    },
  },
};

export const WithPopovers: Story = {
  render: () => <ScientificDataGridWithPopovers />,
  parameters: {
    docs: {
      source: {
        code: scientificDataGridWithPopoversSource,
      },
    },
  },
};
