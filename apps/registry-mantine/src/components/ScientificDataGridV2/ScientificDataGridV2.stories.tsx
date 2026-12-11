import type { Meta, StoryObj } from '@storybook/react-vite';
import { ScientificDataGridV2 } from './ScientificDataGridV2';
import ScientificDataGridV2Basic from './examples/ScientificDataGridV2Basic';
import scientificDataGridV2BasicSource from './examples/ScientificDataGridV2Basic.tsx?raw';
import ScientificDataGridV2WithSigFigs from './examples/ScientificDataGridV2WithSigFigs';
import scientificDataGridV2WithSigFigsSource from './examples/ScientificDataGridV2WithSigFigs.tsx?raw';
import ScientificDataGridV2WithPopovers from './examples/ScientificDataGridV2WithPopovers';
import scientificDataGridV2WithPopoversSource from './examples/ScientificDataGridV2WithPopovers.tsx?raw';

const meta = {
  title: 'Components/ScientificDataGridV2',
  component: ScientificDataGridV2,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ScientificDataGridV2>;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => <ScientificDataGridV2Basic />,
  parameters: {
    docs: {
      source: {
        code: scientificDataGridV2BasicSource,
      },
    },
  },
};

export const WithSigFigs: Story = {
  render: () => <ScientificDataGridV2WithSigFigs />,
  parameters: {
    docs: {
      source: {
        code: scientificDataGridV2WithSigFigsSource,
      },
    },
  },
};

export const WithPopovers: Story = {
  render: () => <ScientificDataGridV2WithPopovers />,
  parameters: {
    docs: {
      source: {
        code: scientificDataGridV2WithPopoversSource,
      },
    },
  },
};
