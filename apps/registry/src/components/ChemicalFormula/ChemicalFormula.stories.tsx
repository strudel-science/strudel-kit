import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChemicalFormula } from './ChemicalFormula';
import ChemicalFormulaBasic from './examples/ChemicalFormulaBasic';
import chemicalFormulaBasicSource from './examples/ChemicalFormulaBasic.tsx?raw';
import ChemicalFormulaWithComplexSubscripts from './examples/ChemicalFormulaWithComplexSubscripts';
import chemicalFormulaWithComplexSubscriptsSource from './examples/ChemicalFormulaWithComplexSubscripts.tsx?raw';

const meta = {
  title: 'Components/ChemicalFormula',
  component: ChemicalFormula,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ChemicalFormula>;

export default meta;
type Story = StoryObj;

export const Basic: Story = {
  render: () => <ChemicalFormulaBasic />,
  parameters: {
    docs: {
      source: {
        code: chemicalFormulaBasicSource,
      },
    },
  },
};

export const WithComplexSubscripts: Story = {
  render: () => <ChemicalFormulaWithComplexSubscripts />,
  parameters: {
    docs: {
      source: {
        code: chemicalFormulaWithComplexSubscriptsSource,
      },
    },
  },
};
