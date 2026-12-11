import { ThemeProvider } from '@mui/material/styles';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import React from 'react';
import { muiTheme } from './muiTheme';

function Root({ children }: { children: React.ReactNode }) {
  return (
    <>
      <InitColorSchemeScript defaultMode="dark" />
      <ThemeProvider theme={muiTheme} defaultMode="dark">
        {children}
      </ThemeProvider>
    </>
  );
}

export default Root;
