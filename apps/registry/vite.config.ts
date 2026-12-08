/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import type { Plugin } from 'vite';
const dirname =
  typeof __dirname !== 'undefined'
    ? __dirname
    : path.dirname(fileURLToPath(import.meta.url));

/**
 * Serves `/dummy-data/*` requests directly from `src/blocks/<block>/data/*`
 * in dev and copies them into `<outDir>/dummy-data/*` during production builds
 * so block pages can be previewed interactively without duplicating data files.
 */
function serveBlockDummyData(): Plugin {
  const blocksDir = path.resolve(dirname, './src/blocks');
  const contentTypes: Record<string, string> = {
    '.json': 'application/json; charset=utf-8',
    '.csv': 'text/csv; charset=utf-8',
    '.tsv': 'text/tab-separated-values; charset=utf-8',
  };

  return {
    name: 'serve-block-dummy-data',
    configureServer(server) {
      server.middlewares.use('/dummy-data', (req, res, next) => {
        const requestedFile = (req.url ?? '').split('?')[0].replace(/^\/+/, '');
        if (!requestedFile || requestedFile.includes('..')) {
          return next();
        }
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
            const ext = path.extname(candidate).toLowerCase();
            res.setHeader(
              'Content-Type',
              contentTypes[ext] ?? 'application/octet-stream'
            );
            fs.createReadStream(candidate).pipe(res);
            return;
          }
        }
        next();
      });
    },
    writeBundle(options) {
      const outDir = options.dir
        ? path.resolve(options.dir)
        : path.resolve(dirname, 'dist');
      const dummyDataOutDir = path.join(outDir, 'dummy-data');
      fs.mkdirSync(dummyDataOutDir, { recursive: true });
      const blockDirs = fs.readdirSync(blocksDir, { withFileTypes: true });
      for (const entry of blockDirs) {
        if (!entry.isDirectory()) continue;
        const dataDir = path.join(blocksDir, entry.name, 'data');
        if (!fs.existsSync(dataDir)) continue;
        for (const file of fs.readdirSync(dataDir, { withFileTypes: true })) {
          if (!file.isFile()) continue;
          fs.copyFileSync(
            path.join(dataDir, file.name),
            path.join(dummyDataOutDir, file.name)
          );
        }
      }
    },
  };
}

const base = process.env.VITE_BASE_URL
  ? `${process.env.VITE_BASE_URL.replace(/\/+$/, '')}/`
  : '/';

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  base,
  plugins: [
    tanstackRouter({
      target: 'react',
      routesDirectory: './src',
      virtualRouteConfig: './src/pages/routes.ts',
      generatedRouteTree: './src/routeTree.gen.ts',
      autoCodeSplitting: true,
    }),
    react(),
    serveBlockDummyData(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(dirname, './src'),
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: ['src/**/*.test.{ts,tsx}'],
          setupFiles: ['./src/test/setup.ts'],
          server: {
            deps: {
              inline: ['@mui/x-data-grid'],
            },
          },
        },
      },
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [
              {
                browser: 'chromium',
              },
            ],
          },
          setupFiles: ['.storybook/vitest.setup.ts'],
        },
      },
    ],
  },
});
