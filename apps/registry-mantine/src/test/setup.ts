import '@testing-library/jest-dom/vitest';
import { cleanup, configure } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import { afterEach, vi } from 'vitest';

configure({ asyncUtilTimeout: 5000 });

afterEach(() => {
  cleanup();
});

// Polyfill ResizeObserver for MUI DataGrid and other layout-aware components in jsdom
if (typeof globalThis.ResizeObserver === 'undefined') {
  class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  globalThis.ResizeObserver = ResizeObserver;
}

// Stub window.scrollTo for jsdom
if (typeof window !== 'undefined') {
  window.scrollTo = vi.fn();
}

// Polyfill window.matchMedia for MUI components
if (typeof window !== 'undefined' && !window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
  });
}

// Mock react-plotly.js globally so components using Plotly render cleanly in jsdom
vi.mock('react-plotly.js', () => ({
  default: ({
    data,
    layout,
  }: {
    data?: unknown[];
    layout?: { title?: string };
  }) => {
    const React = require('react');
    return React.createElement('div', {
      className: 'js-plotly-plot',
      'data-testid': 'plotly-chart',
      'data-traces': Array.isArray(data) ? data.length : 0,
      'data-title': layout?.title ?? '',
    });
  },
}));

// Mock echarts globally so components using Apache ECharts render cleanly in jsdom
vi.mock('echarts', () => ({
  init: vi.fn((container: HTMLElement) => ({
    setOption: vi.fn((option?: { series?: unknown[] }) => {
      if (container && option) {
        container.dataset.seriesCount = String(
          Array.isArray(option.series) ? option.series.length : 0
        );
      }
    }),
    resize: vi.fn(),
    dispose: vi.fn(),
  })),
}));

// Intercept /dummy-data/* fetch requests and serve local files from src/blocks/*/data/*
const blocksDir = path.resolve(process.cwd(), 'src/blocks');
const originalFetch = globalThis.fetch;

globalThis.fetch = vi.fn(
  async (input: RequestInfo | URL, init?: RequestInit) => {
    const urlString =
      typeof input === 'string'
        ? input
        : input instanceof URL
          ? input.toString()
          : input.url;

    const normalizedUrl = urlString.replace(/^https?:\/\/[^/]+/, '');
    const dummyPrefix = '/dummy-data/';
    const dummyIndex = normalizedUrl.indexOf(dummyPrefix);

    if (dummyIndex !== -1) {
      const requestedFile = normalizedUrl
        .slice(dummyIndex + dummyPrefix.length)
        .split('?')[0]
        .replace(/^\/+/, '');

      if (requestedFile && !requestedFile.includes('..')) {
        const blockDirs = fs.readdirSync(blocksDir, { withFileTypes: true });
        for (const entry of blockDirs) {
          if (!entry.isDirectory()) continue;
          const candidate = path.join(
            blocksDir,
            entry.name,
            'data',
            requestedFile
          );
          if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            const content = fs.readFileSync(candidate, 'utf-8');
            const ext = path.extname(candidate).toLowerCase();
            const contentType =
              ext === '.json'
                ? 'application/json'
                : ext === '.csv'
                  ? 'text/csv'
                  : ext === '.tsv'
                    ? 'text/tab-separated-values'
                    : 'text/plain';
            return new Response(content, {
              status: 200,
              headers: { 'Content-Type': contentType },
            });
          }
        }
      }
      return new Response('Not Found', { status: 404 });
    }

    return originalFetch(input, init);
  }
) as typeof fetch;
