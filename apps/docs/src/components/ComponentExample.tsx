import React, { useMemo } from "react";
import CodeBlock from "@theme/CodeBlock";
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
    <ThemeProvider theme={muiTheme}>
      <Box
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          bgcolor: "background.paper",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            p: 4,
            minHeight: 160,
          }}
        >
          {children}
        </Box>
        <Box
          sx={{
            borderTop: 1,
            borderColor: "divider",
            '& > div': {
              borderRadius: 0,
              marginBottom: 0,
            }
          }}
        >
          <CodeBlock language={language} title={title}>
            {code.trim()}
          </CodeBlock>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
