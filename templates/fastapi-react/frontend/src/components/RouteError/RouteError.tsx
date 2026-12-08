import { Alert, AlertTitle, Button, Container } from '@mui/material';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { ErrorComponentProps, useRouter } from '@tanstack/react-router';
import { useEffect } from 'react';
import { getErrorMessage } from '@/api/client';

interface RouteErrorProps extends ErrorComponentProps {
  title?: string;
}

export function RouteError({ error, reset, title }: RouteErrorProps) {
  const router = useRouter();
  const queryErrorResetBoundary = useQueryErrorResetBoundary();

  useEffect(() => {
    queryErrorResetBoundary.reset();
  }, [queryErrorResetBoundary]);

  const handleRetry = () => {
    reset();
    void router.invalidate();
  };

  return (
    <Container sx={{ paddingTop: 2 }}>
      <Alert
        severity="error"
        action={
          <Button color="inherit" size="small" onClick={handleRetry}>
            Retry
          </Button>
        }
      >
        {title && <AlertTitle>{title}</AlertTitle>}
        {getErrorMessage(error)}
      </Alert>
    </Container>
  );
}
