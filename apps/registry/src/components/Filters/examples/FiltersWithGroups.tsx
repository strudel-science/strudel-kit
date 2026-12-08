import { Filters } from '@/components/Filters';
import { FilterContext } from '@/components/FilterContext';
import { FilterField } from '@/components/FilterField';
import { FilterGroup } from '@/components/FilterGroup';

export default function FiltersWithGroups() {
  return (
    <FilterContext>
      <Filters grouped={false}>
        <FilterGroup label="Basic Info" groupId="basic-info">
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
        </FilterGroup>
        <FilterGroup label="Metrics" groupId="metrics">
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
        </FilterGroup>
      </Filters>
    </FilterContext>
  );
}
