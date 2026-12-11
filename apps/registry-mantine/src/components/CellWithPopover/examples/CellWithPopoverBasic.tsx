import { Box } from '@mantine/core';
import { CellWithPopover } from '@/components/CellWithPopover';

export default function CellWithPopoverBasic() {
  return (
    <Box w={250} h={30} style={{ overflow: 'hidden' }}>
      <CellWithPopover>
        This is a very long content that should trigger the popover when it
        overflows the cell.
      </CellWithPopover>
    </Box>
  );
}
