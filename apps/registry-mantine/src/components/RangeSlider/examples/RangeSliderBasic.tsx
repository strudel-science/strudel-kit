import { Box } from '@mantine/core';
import { RangeSlider } from '@/components/RangeSlider';

export default function RangeSliderBasic() {
  return (
    <Box w={300}>
      <RangeSlider min={0} max={5000} />
    </Box>
  );
}
