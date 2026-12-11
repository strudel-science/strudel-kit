import { ActionIcon, Box, Group, Title } from '@mantine/core';
import { IconUserCircle } from '@tabler/icons-react';
import React from 'react';
import { AppLink } from '@/components/AppLink';
import { ImageWrapper } from '@/components/ImageWrapper';
import { cleanPath } from '@/lib/query-params.utils';
import classes from './TopBar.module.css';

/**
 * Top navigation bar component
 */
export const TopBar: React.FC = () => {
  return (
    <Box component="nav" className={classes.nav}>
      <Box className={classes.toolbar}>
        <Group gap="md" align="center" className={classes.brandGroup}>
          <AppLink to="/">
            <ImageWrapper height={30}>
              <img
                src={cleanPath(
                  `${import.meta.env.BASE_URL}/strudel-logo-icon.png`
                )}
                alt="STRUDEL logo"
              />
            </ImageWrapper>
          </AppLink>
          <AppLink to="/">
            <Title order={4} className={classes.brandTitle}>
              My Project
            </Title>
          </AppLink>
        </Group>
        <ActionIcon
          size="lg"
          variant="subtle"
          color="dark"
          aria-label="Account"
        >
          <IconUserCircle size={24} />
        </ActionIcon>
      </Box>
    </Box>
  );
};
