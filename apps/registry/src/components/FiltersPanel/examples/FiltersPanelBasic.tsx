import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { FilterContext } from '@/components/FilterContext';
import { FiltersPanel } from '@/components/FiltersPanel';
import { FilterConfig } from '@/lib/filters.types';

const filterConfigs: FilterConfig[] = [
  {
    field: 'category',
    label: 'Category',
    tooltip: 'Type of natural disaster event',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        { label: 'Groundwater', value: 'Groundwater' },
        { label: 'Fires', value: 'Fires' },
        { label: 'Floods', value: 'Floods' },
        { label: 'Earthquakes', value: 'Earthquakes' },
      ],
    },
  },
  {
    field: 'tags',
    label: 'Tags',
    operator: 'contains-one-of',
    filterComponent: 'CheckboxList',
    filterProps: {
      options: [
        { label: 'Boreal forest', value: 'Boreal forest' },
        {
          label: 'Carbon and greenhouse gas emissions',
          value: 'Carbon and greenhouse gas emissions',
        },
        { label: 'Ecology', value: 'Ecology' },
      ],
    },
  },
  {
    field: 'volume',
    label: 'Volume',
    tooltip: 'Volume calculated by workflow',
    units: 'm³',
    operator: 'between-inclusive',
    filterComponent: 'RangeSlider',
    filterProps: {
      min: 0,
      max: 100,
      step: 1,
    },
  },
];

export default function FiltersPanelBasic() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <FilterContext>
        <FiltersPanel filterConfigs={filterConfigs} />
      </FilterContext>
    </LocalizationProvider>
  );
}
