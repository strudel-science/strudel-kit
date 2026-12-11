import React, { ReactNode } from 'react';
import { Box, Card, Group, Stack, Text, Title } from '@mantine/core';
import classes from './LinkCard.module.css';

export interface LinkCardProps {
  href?: string;
  target?: React.HTMLAttributeAnchorTarget;
  label?: ReactNode;
  image?: ReactNode;
  description?: ReactNode;
}

/**
 * Clickable card link with optional image, label, and description.
 */
export const LinkCard: React.FC<LinkCardProps> = ({
  href = '#',
  target = '_blank',
  label,
  image,
  description,
}) => {
  return (
    <Card
      component="a"
      href={href}
      target={target}
      padding="md"
      radius="sm"
      className={classes.card}
    >
      <Stack gap="xs">
        <Group gap="xs" align="center">
          {image && <Box className={classes.imageBox}>{image}</Box>}
          <Title order={4}>{label}</Title>
        </Group>
        {description && (
          <Text size="sm" c="dimmed">
            {description}
          </Text>
        )}
      </Stack>
    </Card>
  );
};
