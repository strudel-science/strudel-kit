import dayjs from 'dayjs';
import { DataFilter, FilterConfig } from '@/lib/filters.types';

export const filterBySearchText = <T extends Record<string, unknown>>(
  allData: T[],
  searchText?: string
): T[] => {
  let filteredData = allData;
  if (searchText) {
    filteredData = allData.filter((d) => {
      const rowString = JSON.stringify(d).toLowerCase();
      return rowString.indexOf(searchText.toLowerCase()) > -1;
    });
  }
  return filteredData;
};

export const filterByDataFilters = <T extends Record<string, unknown>>(
  allData: T[],
  filters: DataFilter[],
  filterConfigs: FilterConfig[]
): T[] => {
  let filteredData = allData;
  if (allData && filters.length > 0) {
    // Pre build map of filter to operator for performance boost
    const filterOperatorMap: Record<string, string | undefined> = {};
    filters.forEach((f) => {
      if (filterConfigs) {
        const filterConfig = filterConfigs.find((c) => c.field === f.field);
        filterOperatorMap[f.field] = filterConfig?.operator;
      }
    });
    filteredData = allData.filter((d) => {
      let include = true;
      // All filters have to be matched for a row to be included in the filtered data
      filters.forEach((f) => {
        let match = false;
        if (include === true) {
          const cellValue = d[f.field];
          switch (filterOperatorMap[f.field]) {
            case 'contains': {
              if (
                typeof cellValue === 'string' &&
                typeof f.value === 'string' &&
                cellValue.indexOf(f.value) > -1
              ) {
                match = true;
              }
              break;
            }
            case 'contains-one-of': {
              if (Array.isArray(f.value)) {
                f.value.forEach((v) => {
                  if (!match) {
                    if (Array.isArray(cellValue)) {
                      if (cellValue.indexOf(v) > -1) {
                        match = true;
                      }
                    } else if (cellValue === v) {
                      match = true;
                    }
                  }
                });
              }
              break;
            }
            case 'equals-one-of': {
              if (Array.isArray(f.value)) {
                f.value.forEach((v) => {
                  if (!match && cellValue === v) {
                    match = true;
                  }
                });
              }
              break;
            }
            case 'between-inclusive': {
              if (Array.isArray(f.value)) {
                const min = Number(f.value[0]);
                const max = Number(f.value[1]);
                const numValue = Number(cellValue);
                if (
                  !Number.isNaN(numValue) &&
                  numValue >= min &&
                  numValue <= max
                ) {
                  match = true;
                }
              }
              break;
            }
            case 'between-dates-inclusive': {
              if (
                typeof cellValue === 'string' &&
                Array.isArray(f.value) &&
                f.value[0] &&
                f.value[1]
              ) {
                const dateValue = dayjs(cellValue);
                if (
                  dateValue.isAfter(f.value[0]) &&
                  dateValue.isBefore(f.value[1])
                ) {
                  match = true;
                }
              } else {
                match = true;
              }
              break;
            }
            default:
              break;
          }
        }
        if (!match) include = false;
      });
      return include;
    });
  }
  return filteredData;
};

export const filterData = <T extends Record<string, unknown>>(
  allData: T[],
  filters: DataFilter[],
  filterConfigs: FilterConfig[],
  searchText?: string
): T[] => {
  const filteredByText = filterBySearchText(allData, searchText);
  const filteredByTextAndDataFilters = filterByDataFilters(
    filteredByText,
    filters,
    filterConfigs
  );
  return filteredByTextAndDataFilters;
};
