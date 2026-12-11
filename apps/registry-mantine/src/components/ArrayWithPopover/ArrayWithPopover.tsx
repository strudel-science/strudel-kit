import { Badge, Box, Popover } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './ArrayWithPopover.module.css';

interface ArrayWithPopoverProps {
  values: string[] | number[];
}

/**
 * Array of Badges with a popover to show the full list.
 * This is used to render arrays in table cells where the
 * list is cut off by the edge of the cell.
 */
export const ArrayWithPopover: React.FC<ArrayWithPopoverProps> = ({
  values,
}) => {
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
            data-testid="array-with-popover-target"
            className={classes.target}
            onMouseEnter={open}
            onMouseLeave={close}
          >
            {values.map((v) => (
              <Badge key={v} size="sm" variant="light" color="gray" radius="xl">
                {v}
              </Badge>
            ))}
          </Box>
        </Popover.Target>
        <Popover.Dropdown className={classes.dropdown}>
          <Box id="mouse-over-popover" className={classes.popoverList}>
            {values.map((v) => (
              <Badge key={v} size="sm" variant="light" color="gray" radius="xl">
                {v}
              </Badge>
            ))}
          </Box>
        </Popover.Dropdown>
      </Popover>
    </Box>
  );
};
