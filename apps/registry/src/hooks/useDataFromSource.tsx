import * as d3 from 'd3-fetch';
import { useEffect, useState } from 'react';
import { cleanPath } from '@/lib/query-params.utils';

/**
 * Get data from a local source or REST API.
 * Include the local basename if pulling from a local source.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const useDataFromSource = (dataSource: string): any => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [data, setData] = useState<any>();
  /** Get the base portion of the URL. Will be blank when running locally. */
  const base = document.querySelector('base')?.getAttribute('href') ?? '';
  /**
   * Use the VITE_BASE_URL env variable to specify a path prefix that
   * should be added to routes and local requests
   */
  const basePath = import.meta.env.VITE_BASE_URL || '';
  const leadingSlash = basePath ? '/' : '';
  const basename = cleanPath(leadingSlash + base + basePath);

  useEffect(() => {
    const fetchData = async () => {
      const fileExtension = dataSource.split('.').pop();
      const isExternal = dataSource.startsWith('http');
      const dataSourcePath = isExternal
        ? dataSource
        : `${basename}/${dataSource}`;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let newData: any = [];
      if (fileExtension === 'csv') {
        newData = await d3.csv(dataSourcePath);
      } else if (fileExtension === 'tsv') {
        newData = await d3.tsv(dataSourcePath);
      } else if (fileExtension === 'json' || isExternal) {
        let headers = new Headers();
        const apiTokenName = localStorage.getItem('apiTokenName');
        const apiTokenValue = localStorage.getItem('apiTokenValue');
        if (apiTokenName && apiTokenValue) {
          headers = new Headers({
            [apiTokenName]: apiTokenValue,
          });
        }
        try {
          const response = await fetch(dataSourcePath, {
            headers,
            method: 'GET',
            redirect: 'follow',
          });
          if (!response.ok) {
            throw new Error('unable to fetch');
          }
          newData = await response.json();
        } catch (e) {
          console.log(e);
        }
      }
      setData(newData);
    };
    fetchData();
  }, [basename, dataSource]);

  return data;
};
