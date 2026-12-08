import React, { useEffect } from 'react';
import ColorModeToggle from '@theme-original/ColorModeToggle';
import type ColorModeToggleType from '@theme/ColorModeToggle';
import type { WrapperProps } from '@docusaurus/types';
import { useColorScheme } from '@mui/material';

type Props = WrapperProps<typeof ColorModeToggleType>;

export default function ColorModeToggleWrapper(props: Props): React.ReactNode {
  const { setMode } = useColorScheme();
  const { value } = props;

  useEffect(() => {
    setMode(value ?? 'system');
  }, [value, setMode]);

  return <ColorModeToggle {...props} />;
}
