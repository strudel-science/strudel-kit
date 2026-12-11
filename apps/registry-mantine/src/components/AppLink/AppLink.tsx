import React from 'react';
import { Anchor, AnchorProps } from '@mantine/core';
import { createLink } from '@tanstack/react-router';

const MantineAnchor = React.forwardRef<HTMLAnchorElement, AnchorProps>(
  (props, ref) => <Anchor ref={ref} {...props} />
);

MantineAnchor.displayName = 'MantineAnchor';

/**
 * Link component for in-app links.
 * Connects the TanStack Router link props to the Mantine Anchor component.
 */
export const AppLink = createLink(MantineAnchor);
