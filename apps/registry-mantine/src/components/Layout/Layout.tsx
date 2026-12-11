import { Box, Stack } from '@mantine/core';
import React, { PropsWithChildren } from 'react';
import { Footer } from '@/components/Footer';
import { TopBar } from '@/components/TopBar';
import classes from './Layout.module.css';

/**
 * Basic layout with navbar and footer
 */
export const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <Stack gap="md" className={classes.layout}>
      <TopBar />
      <Box className={classes.content}>{children}</Box>
      <Footer />
    </Stack>
  );
};
