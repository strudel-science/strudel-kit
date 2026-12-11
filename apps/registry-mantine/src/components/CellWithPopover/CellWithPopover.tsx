import { Box, Popover } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { PropsWithChildren } from 'react';
import classes from './CellWithPopover.module.css';

/**
 * Generic inner cell content with a popover to show the full contents.
 * This is used to render cells with too much content to display
 * inside a single cell. Full content is displayed on hover in a popover box.
 */
export const CellWithPopover: React.FC<PropsWithChildren> = ({ children }) => {
  const [opened, { close, open }] = useDisclosure(false);

  return (
    <Box className={classes.wrapper}>
      <Popover
        opened={opened}
        position="top-start"
        shadow="md"
        withinPortal
        returnFocus={false}
        transitionProps={{ duration: 0 }}
      >
        <Popover.Target>
          <Box
            className={classes.target}
            onMouseEnter={open}
            onMouseLeave={close}
          >
            {children}
          </Box>
        </Popover.Target>
        <Popover.Dropdown className={classes.dropdown}>
          <Box id="mouse-over-popover">{children}</Box>
        </Popover.Dropdown>
      </Popover>
    </Box>
  );
};
