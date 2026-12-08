import { Box } from '@mui/material';
import { LinearMeter } from '@/components/LinearMeter';

export default function LinearMeterBasic() {
  return (
    <Box sx={{ width: '200px' }}>
      <LinearMeter value={75} />
    </Box>
  );
}
