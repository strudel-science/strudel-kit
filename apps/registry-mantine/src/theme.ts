import { Anchor, createTheme } from '@mantine/core';

/**
 * Mantine Theme object for setting app-wide and component-wide styles.
 * Specify colors, spacing, fonts, and more.
 * Learn more about theme options: https://mantine.dev/theming/theme-object/
 */
export const theme = createTheme({
  fontFamily: 'Avenir Next, sans-serif, Helvetica, Arial',
  headings: {
    fontFamily: 'Avenir Next, sans-serif, Helvetica, Arial',
  },
  components: {
    Anchor: Anchor.extend({
      defaultProps: {
        underline: 'never',
      },
    }),
  },
});
