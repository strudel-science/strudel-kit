import { Box } from '@mui/material';
import { ArrayWithPopover } from '@/components/ArrayWithPopover';

export default function ArrayWithPopoverBasic() {
  return (
    <Box sx={{ width: 250, overflow: 'hidden' }}>
      <ArrayWithPopover
        values={[
          'option1',
          'option2',
          'option3',
          'option4',
          'option5',
          'option6',
        ]}
      />
    </Box>
  );
}
