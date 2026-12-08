import type { Meta, StoryObj } from '@storybook/react-vite';
import { Filters } from './Filters';
import FiltersBasic from './examples/FiltersBasic';
import filtersBasicSource from './examples/FiltersBasic.tsx?raw';
import FiltersWithGroups from './examples/FiltersWithGroups';
import filtersWithGroupsSource from './examples/FiltersWithGroups.tsx?raw';

const meta = {
  title: 'Components/Filters',
  component: Filters,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Filters>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <FiltersBasic />,
  parameters: {
    docs: {
      source: {
        code: filtersBasicSource,
      },
    },
  },
};

export const WithGroups: Story = {
  render: () => <FiltersWithGroups />,
  parameters: {
    docs: {
      source: {
        code: filtersWithGroupsSource,
      },
    },
  },
};
