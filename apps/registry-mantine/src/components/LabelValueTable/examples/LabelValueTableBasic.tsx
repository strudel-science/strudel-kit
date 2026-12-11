import { LabelValueTable } from '@/components/LabelValueTable';

export default function LabelValueTableBasic() {
  return (
    <LabelValueTable
      rows={[
        { label: 'Gene Symbol', value: 'LOC100737821' },
        { label: 'Gene type', value: 'protein coding' },
        { label: 'Organism', value: 'Sus scrofa' },
      ]}
    />
  );
}
