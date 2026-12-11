import { Box, Container, Grid, Group, Stack, Text } from '@mantine/core';
import React from 'react';
import { AppLink } from '@/components/AppLink';
import { ImageWrapper } from '@/components/ImageWrapper';
import { cleanPath } from '@/lib/query-params.utils';
import classes from './Footer.module.css';

/**
 * Bottom footer component
 */
export const Footer: React.FC = () => {
  return (
    <Box component="footer" className={classes.footer}>
      <Container>
        <Grid>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Group gap="md" className={classes.links}>
              <AppLink to="/">Home</AppLink>
            </Group>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="md" align="center">
              <Text>
                Describe your project, place a copyright statement, or credit
                your funding organizations.
              </Text>
              <AppLink to="/">
                <ImageWrapper height={60}>
                  <img
                    src={cleanPath(
                      `${import.meta.env.BASE_URL}/strudel-logo-header.png`
                    )}
                    alt="STRUDEL logo"
                  />
                </ImageWrapper>
              </AppLink>
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
};
