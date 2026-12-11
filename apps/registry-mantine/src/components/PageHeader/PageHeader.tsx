import React from 'react';
import {
  Anchor,
  Breadcrumbs,
  Group,
  Paper,
  PaperProps,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconHome } from '@tabler/icons-react';
import classes from './PageHeader.module.css';

export interface PageHeaderProps extends PaperProps {
  pageTitle: React.ReactNode;
  breadcrumbTitle?: string;
  description?: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  pageTitle,
  breadcrumbTitle,
  description,
  actions,
  className,
  ...rest
}) => {
  return (
    <Paper
      shadow="none"
      className={className ? `${classes.root} ${className}` : classes.root}
      {...rest}
    >
      <Group gap="md" justify="space-between" align="flex-start">
        <Stack gap="xs">
          <Breadcrumbs aria-label="breadcrumb">
            <Anchor
              underline="hover"
              href="/"
              className={classes.breadcrumbLink}
            >
              <IconHome size={18} />
            </Anchor>
            <Anchor underline="hover" className={classes.breadcrumbLink}>
              ...
            </Anchor>
            <Text size="sm">{breadcrumbTitle || pageTitle}</Text>
          </Breadcrumbs>
          <Title order={1} size="h2">
            {pageTitle}
          </Title>
          {description && <Text size="sm">{description}</Text>}
        </Stack>
        {actions}
      </Group>
    </Paper>
  );
};
