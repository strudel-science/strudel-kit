import { Box } from '@mui/material';
import { RangeSlider } from '@/components/RangeSlider';

export default function RangeSliderBasic() {
  return (
    <Box sx={{ width: 300 }}>
      <RangeSlider min={0} max={5000} />
    </Box>
  );
}
