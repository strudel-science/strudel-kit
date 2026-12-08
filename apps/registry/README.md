# STRUDEL Registry

A public [shadcn](https://ui.shadcn.com/docs/registry) registry of React components, task flow templates, hooks, and utilities for scientific web applications.

This registry is **not** published to npm. Instead, code is distributed through the shadcn CLI (`npx shadcn@latest add ...`) and copied directly into your repository so you own and can freely customize the source code.

- **MUI-based**: Built on `@mui/material` and other modern open source frontend libraries.
- **No Tailwind, Radix, or Base UI**: Components do not use Tailwind CSS, Radix UI, or Base UI.
- **Automatic dependency resolution**: Installing a component automatically installs its required MUI npm dependencies and any internal STRUDEL components, types, or utilities it depends on.

See [the docs](https://strudel.science/strudel-kit/docs) for usage guides and demos.

Or see the components in [our storybook](https://strudel.science/strudel-kit/storybook).

## Development & Building the Registry

Use the Node version specified in `.nvmrc` (requires [nvm](https://github.com/nvm-sh/nvm)) and install local development dependencies:

```bash
nvm use
npm install
```

### Build the Registry JSON Files

Compile `registry.json` and the component source files into static JSON files under `public/r/`:

```bash
npm run registry:build
```

(`npm run build` runs the same command.)

To publish the public registry, host the generated `public/r/` directory statically (for example, at `https://strudel.science/strudel-kit/r/`).

### Storybook

Run Storybook for local component development:

```bash
npm run storybook
```

### Linting & Formatting

```bash
npm run lint
npm run format:check
```

## License

See LICENSE file for details.
