import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import React from 'react';
import { AppLink } from '@/components/AppLink';
import { ImageWrapper } from '@/components/ImageWrapper';
import { cleanPath } from '@/lib/query-params.utils';

/**
 * Bottom footer component
 */
export const Footer: React.FC = () => {
  return (
    <Box
      sx={{
        backgroundColor: 'white',
        padding: 4,
      }}
    >
      <Container>
        <Grid container>
          <Grid size={{ md: 6 }}>
            <Stack
              spacing={2}
              direction="row"
              useFlexGap
              sx={{
                flexWrap: 'wrap',
              }}
            >
              <AppLink to="/">Home</AppLink>
            </Stack>
          </Grid>
          <Grid size={{ md: 6 }}>
            <Stack spacing={2} alignItems="center">
              <Typography>
                Describe your project, place a copyright statement, or credit
                your funding organizations.
              </Typography>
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
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
