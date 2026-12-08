## Prerequisites

STRUDEL Kit requires Node.js with npm to run the web applications you build. If you don't already have these tools on your system, use the link below to install them:

- [Node.js 18+ with npm and npx](https://nodejs.org/en/download)

<details>
  <summary>**Mac and Linux Users**</summary>

  It is recommended to use nvm to install node, npm, and npx.
</details>

<details>
  <summary>**Windows Users**</summary>

  You have two recommended options for installing node and npm. If you use Powershell, the recommended way is to install using fnm. If you do not use Powershell, the recommended way is to download and run the Windows Installer from the nodejs download page. After running the installer, you will need to either completely reboot your terminal application or run `SET PATH=C:\Program Files\nodejs;%PATH%` in order to use the node and npm commands on the command line.
</details>

## Create a new project

Open a terminal and navigate to the folder where you want your frontend app code to live. Then run the following command:

```bash
npx tiged@latest strudel-science/strudel-kit/templates/fastapi-react/frontend my-frontend-app
```

### (Optional) Fullstack application (Backend REST API + Frontend)

If you want to generate the entire fullstack app scaffolding, omit the `/frontend` from the command:

```bash
npx tiged@latest strudel-science/strudel-kit/templates/fastapi-react my-fullstack-app
```

## Add items from the strudel registry

Inside the new frontend app folder you generated, begin adding task flows, components, hooks, and utilities from the STRUDEL Kit registry.

```
cd my-frontend-app
```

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
