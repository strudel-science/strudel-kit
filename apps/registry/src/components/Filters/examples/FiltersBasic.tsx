import { Filters } from '@/components/Filters';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from '@/components/FilterField';

export default function FiltersBasic() {
  return (
    <FilterContext>
      <Filters grouped={false}>
        <FilterField
          field="name"
          label="Name"
          operator="contains"
          filterComponent="TextField"
        />
        <FilterField
          field="status"
          label="Status"
          operator="contains-one-of"
          filterComponent="CheckboxList"
          filterProps={{
            options: [
              { label: 'Active', value: 'active' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Pending', value: 'pending' },
            ],
          }}
        />
        <FilterField
          field="volume"
          label="Volume"
          tooltip="Volume calculated by workflow"
          units="mL"
          operator="between-inclusive"
          filterComponent="RangeSlider"
          filterProps={{
            min: 0,
            max: 1000,
          }}
        />
      </Filters>
    </FilterContext>
  );
}
