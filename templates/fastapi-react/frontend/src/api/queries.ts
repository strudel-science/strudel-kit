import { queryOptions } from '@tanstack/react-query';
import { client, getErrorStatus } from '@/api/client';
import { User } from '@/api/types';

export const shouldRetryQuery = (failureCount: number, error: Error) => {
  const status = getErrorStatus(error);
  if (status !== undefined && status < 500) {
    return false;
  }
  return failureCount < 2;
};

export const getUsersOptions = () =>
  queryOptions({
    queryKey: ['users'],
    retry: shouldRetryQuery,
    queryFn: async ({ signal }) => {
      const { data } = await client.get<User[]>('users', { signal });
      return data;
    },
  });

export const getUserOptions = (userId: number) =>
  queryOptions({
    queryKey: ['user', userId],
    retry: shouldRetryQuery,
    queryFn: async ({ signal }) => {
      const { data } = await client.get<User>(`users/${userId}`, { signal });
      return data;
    },
  });

export const getCurrentUserOptions = () =>
  queryOptions({
    queryKey: ['me'],
    retry: shouldRetryQuery,
    queryFn: async ({ signal }) => {
      const { data } = await client.get<User>('me', { signal });
      return data;
    },
  });
