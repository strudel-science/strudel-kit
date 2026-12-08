import { getNameFromPath, getTopLevelRoutes } from '@/lib/string.utils';
import {
  Card,
  CardActionArea,
  CardContent,
  Container,
  Grid,
  Typography,
  Link as MuiLink,
  Stack,
  Box,
} from '@mui/material';
import { createFileRoute, Link, useRouter } from '@tanstack/react-router';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  const router = useRouter();
  const topLevelRoutes = getTopLevelRoutes(Object.values(router.routesById));

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom fontWeight={600}>
        STRUDEL App
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        You just started up an app with the STRUDEL Kit! Read{' '}
        <MuiLink
          href="https://strudel.science/strudel-kit/docs"
          target="_blank"
        >
          the docs
        </MuiLink>{' '}
        to learn more.
      </Typography>
      <Stack direction="row" spacing={2} sx={{ mb: 4 }}>
        <Typography variant="body1" sx={{ mb: 4 }}>
          Add what you need from the STRUDEL registry:
        </Typography>
        <Box component="pre" sx={{ color: 'success.main' }}>
          npx shadcn@latest add @strudel/explore-data
        </Box>
      </Stack>
      <Grid container spacing={3}>
        {topLevelRoutes.map((route) => (
          <Grid key={route.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardActionArea
                component={Link}
                to={route.fullPath}
                sx={{ height: '100%', alignItems: 'flex-start' }}
              >
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {getNameFromPath(route.fullPath)}
                  </Typography>
                  <Typography component="pre" color="text.secondary">
                    src/pages/{route.path}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
