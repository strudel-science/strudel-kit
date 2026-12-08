import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { FilterContext } from '@/components/FilterContext';
import { FiltersPanel } from '@/components/FiltersPanel';
import { FilterConfig } from '@/lib/filters.types';

const filterConfigsWithDateRange: FilterConfig[] = [
  {
    field: 'category',
    label: 'Category',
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
    field: 'publication_date',
    label: 'Publication Date',
    operator: 'between-dates-inclusive',
    filterComponent: 'DateRange',
  },
];

export default function FiltersPanelWithDateRangeField() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <FilterContext>
        <FiltersPanel filterConfigs={filterConfigsWithDateRange} />
      </FilterContext>
    </LocalizationProvider>
  );
}
