import { index, physical, rootRoute } from '@tanstack/virtual-file-routes';

export const routes = rootRoute('pages/__root.tsx', [
  index('pages/index.tsx'),
  physical('/compare-data', 'blocks/compare-data/pages'),
  physical('/contribute-data', 'blocks/contribute-data/pages'),
  physical('/explore-data', 'blocks/explore-data/pages'),
  physical('/monitor-activities', 'blocks/monitor-activities/pages'),
  physical('/run-computation', 'blocks/run-computation/pages'),
  physical(
    '/search-data-repositories',
    'blocks/search-data-repositories/pages'
  ),
]);
