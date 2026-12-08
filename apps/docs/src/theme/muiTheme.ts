import { experimental_extendTheme as extendTheme } from '@mui/material';

export const muiTheme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#0143cf',
          light: '#d6b5ff',
          dark: '#180333',
        },
        background: {
          default: '#ffffff',
          paper: '#ffffff',
        },
        text: {
          primary: '#000000',
        },
        grey: {
          200: '#eeeeee',
        },
      },
    },
    dark: {
      palette: {
        primary: {
          main: '#d6b5ff',
          light: '#f7f0ff',
          dark: '#4f4063',
        },
        background: {
          default: '#1e1e24',
          paper: '#2e2e38',
        },
        text: {
          primary: '#ffffff',
        },
      },
    },
  },
  typography: {
    fontFamily: 'Avenir Next, Helvetica, Arial, sans-serif',
  },
});
