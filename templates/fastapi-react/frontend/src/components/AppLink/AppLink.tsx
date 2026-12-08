import { Link } from '@mui/material';
import { createLink } from '@tanstack/react-router';

/**
 * Link component for in-app links.
 * Connects the TanStack Router link props to the MUI Link component.
 */
export const AppLink = createLink(Link);
