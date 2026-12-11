import { CheckboxList } from '@/components/CheckboxList';

export default function CheckboxListBasic() {
  return (
    <CheckboxList
      options={[
        { label: 'Option 1', value: 'option1' },
        { label: 'Option 2', value: 'option2' },
      ]}
      values={['option1']}
    />
  );
}
