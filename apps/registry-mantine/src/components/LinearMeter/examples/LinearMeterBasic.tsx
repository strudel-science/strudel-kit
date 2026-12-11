import { Box } from '@mantine/core';
import { LinearMeter } from '@/components/LinearMeter';

export default function LinearMeterBasic() {
  return (
    <Box w={200}>
      <LinearMeter value={75} />
    </Box>
  );
}
