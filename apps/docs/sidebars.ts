import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mainSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      collapsible: false,
      items: [
        'overview',
        'installation',
        'templates',
        'task-flows',
        'components',
        'hooks-and-utils',
        {
          type: 'category',
          label: 'Resources',
          collapsible: true,
          items: ['resources/usage-with-ai', 'resources/external-resources'],
        },
      ],
    },
    {
      type: 'category',
      label: 'Templates',
      collapsible: false,
      items: ['templates/fastapi-react'],
    },
    {
      type: 'category',
      label: 'Task Flows',
      collapsible: false,
      items: [
        'task-flows/compare-data',
        'task-flows/contribute-data',
        'task-flows/explore-data',
        'task-flows/monitor-activities',
        'task-flows/run-computation',
        'task-flows/search-data-repositories',
      ],
    },
    {
      type: 'category',
      label: 'Components',
      collapsible: false,
      items: [
        'components/app-link',
        'components/array-with-popover',
        'components/cell-with-popover',
        'components/checkbox-list',
        'components/chemical-formula',
        'components/filter-context',
        'components/filter-field',
        'components/filter-group',
        'components/filters',
        'components/filters-panel',
        'components/footer',
        'components/image-wrapper',
        'components/label-value-table',
        'components/layout',
        'components/linear-meter',
        'components/link-card',
        'components/page-header',
        'components/range-slider',
        'components/scientific-data-grid',
        'components/tab-panel',
        'components/top-bar',
      ],
    },
  ],
};

export default sidebars;
