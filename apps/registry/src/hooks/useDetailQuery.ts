import { useQuery } from '@tanstack/react-query';
import { fetchData } from '@/lib/query-params.utils';

export interface DetailQueryConfig {
  dataSource: string;
  dataIdField: string;
  paramId?: string;
  queryMode: 'server' | 'client';
  staticParams: Record<string, string> | null | undefined;
}

/**
 * Helper hook that wraps around the useQuery hook and fetches a
 * single detail item based on the config options supplied.
 */
export const useDetailQuery = (queryConfig: DetailQueryConfig) => {
  const queryParams = { ...queryConfig.staticParams };
  const queryString = new URLSearchParams(queryParams).toString();
  let queryFn: (() => Promise<Record<string, unknown> | undefined>) | undefined;
  if (queryConfig.queryMode === 'server') {
    queryFn = async (): Promise<Record<string, unknown> | undefined> => {
      const response = await fetch(
        `${queryConfig.dataSource}/${queryConfig.paramId}?${queryString}`
      );
      return (await response.json()) as Record<string, unknown>;
    };
  } else if (queryConfig.queryMode === 'client') {
    queryFn = async (): Promise<Record<string, unknown> | undefined> => {
      const results = await fetchData(queryConfig.dataSource);
      return results?.find((d) => {
        if (queryConfig.paramId && d[queryConfig.dataIdField] !== undefined) {
          return (
            String(d[queryConfig.dataIdField]) ===
            queryConfig.paramId.toString()
          );
        }
        return false;
      });
    };
  }

  // Define query for this page and fetch data item
  const { isPending, isFetching, isError, data, error } = useQuery({
    queryKey: [queryConfig.dataSource, queryConfig.paramId],
    queryFn,
  });
  return { isPending, isFetching, isError, data, error };
};
