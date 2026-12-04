import type { Meta, StoryObj } from '@storybook/react-vite';
import { FiltersPanel } from './FiltersPanel';
import FiltersPanelBasic from './examples/FiltersPanelBasic';
import filtersPanelBasicSource from './examples/FiltersPanelBasic.tsx?raw';
import FiltersPanelWithDateRangeField from './examples/FiltersPanelWithDateRangeField';
import filtersPanelWithDateRangeFieldSource from './examples/FiltersPanelWithDateRangeField.tsx?raw';

const meta = {
  title: 'Components/FiltersPanel',
  component: FiltersPanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof FiltersPanel>;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => <FiltersPanelBasic />,
  parameters: {
    docs: {
      source: {
        code: filtersPanelBasicSource,
      },
    },
  },
};

export const WithDateRangeField: Story = {
  render: () => <FiltersPanelWithDateRangeField />,
  parameters: {
    docs: {
      source: {
        code: filtersPanelWithDateRangeFieldSource,
      },
    },
  },
};
