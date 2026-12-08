## Add a `components.json`

Create a `components.json` file in the root of your frontend project:

```json title="components.json"
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "",
    "baseColor": "neutral",
    "cssVariables": false
  },
  "aliases": {
    "components": "@/components",
    "hooks": "@/hooks",
    "utils": "@/lib/utils",
    "lib": "@/lib"
  },
  "registries": {
    "@strudel": "https://strudel.science/strudel-kit/r/{name}.json"
  }
}
```

## Ensure your project can use the `@/*` alias

### Edit `tsconfig.json`

```json title="tsconfig.json"
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Edit `tsconfig.app.json`

If your project uses a separate `tsconfig.app.json`, add the same path mapping there:

```json title="tsconfig.app.json"
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Edit `vite.config.ts`

```ts title="vite.config.ts"
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
```

## Add items from the strudel registry

You can add everything from the registry all at once or only add the pieces you need as you need them.

- Add everything from the registry all at once:

```bash
npx shadcn@latest add @strudel/all
npx shadcn@latest add @strudel/all-task-flows
```

- Add an individual task flow:

```bash
npx shadcn@latest add @strudel/explore-data
```

:::info Adding individual items
When you add any individual item from the registry, any other items that it depends on will automatically be added too.
:::

### More commands

- Add an individual component:

```bash
npx shadcn@latest add @strudel/filters
```

- Add all the components at once:

```bash
npx shadcn@latest add @strudel/all-components
```

- Add all the hooks at once:

```bash
npx shadcn@latest add @strudel/all-hooks
```

- Add all the library utils at once:

```bash
npx shadcn@latest add @strudel/all-lib
```
