import { Box } from '@mui/material';
import { CellWithPopover } from '@/components/CellWithPopover';

export default function CellWithPopoverBasic() {
  return (
    <Box sx={{ width: 250, height: 30, overflow: 'hidden' }}>
      <CellWithPopover>
        This is a very long content that should trigger the popover when it
        overflows the cell.
      </CellWithPopover>
    </Box>
  );
}
