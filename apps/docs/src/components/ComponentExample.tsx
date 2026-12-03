import React, { useMemo } from "react";
import CodeBlock from "@theme/CodeBlock";
import Tabs from "@theme/Tabs";
import TabItem from "@theme/TabItem";
import { useColorMode } from "@docusaurus/theme-common";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";

interface ComponentExampleProps {
  /** The rendered example component */
  children: React.ReactNode;
  /** Raw source code string (e.g. imported via `!!raw-loader!...`) */
  code: string;
  /** Optional title shown above the code block */
  title?: string;
  /** Language for syntax highlighting (defaults to "tsx") */
  language?: string;
}

export default function ComponentExample({
  children,
  code,
  title,
  language = "tsx",
}: ComponentExampleProps) {
  const { colorMode } = useColorMode();

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: colorMode === "dark" ? "dark" : "light",
        },
      }),
    [colorMode]
  );

  return (
    <Tabs>
      <TabItem value="preview" label="Preview" default>
        <ThemeProvider theme={muiTheme}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              p: 4,
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              bgcolor: "background.paper",
              minHeight: 160,
            }}
          >
            {children}
          </Box>
        </ThemeProvider>
      </TabItem>
      <TabItem value="code" label="Code">
        <CodeBlock language={language} title={title}>
          {code.trim()}
        </CodeBlock>
      </TabItem>
    </Tabs>
  );
}
