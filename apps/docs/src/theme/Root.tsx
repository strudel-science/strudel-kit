import {
  Experimental_CssVarsProvider as CssVarsProvider,
  getInitColorSchemeScript,
} from '@mui/material';
import React from 'react';
import { muiTheme } from './muiTheme';

function Root({ children }: { children: React.ReactNode }) {
  return (
    <>
      {getInitColorSchemeScript({ defaultMode: 'dark' })}
      <CssVarsProvider theme={muiTheme} defaultMode="dark">
        {children}
      </CssVarsProvider>
    </>
  );
}

export default Root;
