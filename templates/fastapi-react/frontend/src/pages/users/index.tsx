import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute, ErrorComponentProps } from '@tanstack/react-router';
import { Card, CardContent, Container, Typography } from '@mui/material';
import { getUsersOptions } from '@/api/queries';
import { RouteError } from '@/components/RouteError';

export const Route = createFileRoute('/users/')({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(getUsersOptions());
  },
  errorComponent: (props: ErrorComponentProps) => (
    <RouteError {...props} title="Failed to load users" />
  ),
  component: UsersPage,
});

function UsersPage() {
  const { data: users } = useSuspenseQuery(getUsersOptions());

  return (
    <Container sx={{ paddingTop: 2 }}>
      {users.map((user) => (
        <Card key={user.id}>
          <CardContent>
            <Typography variant="h6">{user.fullname}</Typography>
            <Typography color="textSecondary">{user.email}</Typography>
          </CardContent>
        </Card>
      ))}
      {users.length === 0 && <div>No users found.</div>}
    </Container>
  );
}
