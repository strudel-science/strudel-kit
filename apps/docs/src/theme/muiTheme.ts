import { experimental_extendTheme as extendTheme } from '@mui/material';

export const muiTheme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: '#0143cf',
        },
        secondary: {
          main: '#180333',
        },
        info: {
          main: '#D6B5FF',
          light: '#F7F0FF',
        },
        success: {
          main: '#C8E6C9',
        },
        warning: {
          main: '#FFE0B2',
        },
        error: {
          main: '#FF4D4D',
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
        secondary: {
          main: '#0143cf',
        },
        info: {
          main: '#180333',
        },
        success: {
          main: '#C8E6C9',
        },
        warning: {
          main: '#FFE0B2',
        },
        error: {
          main: '#FF4D4D',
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
