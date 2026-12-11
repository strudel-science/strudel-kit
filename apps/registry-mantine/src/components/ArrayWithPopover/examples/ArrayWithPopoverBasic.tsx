import { Box } from '@mantine/core';
import { ArrayWithPopover } from '@/components/ArrayWithPopover';

export default function ArrayWithPopoverBasic() {
  return (
    <Box w={250} style={{ overflow: 'hidden' }}>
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
