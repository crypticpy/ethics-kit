import Chip from '@mui/material/Chip';
import { getRiskTone } from '../theme/tokens';

export function RiskChip({ value }: { value: string }) {
  const tone = getRiskTone(value);

  return (
    <Chip
      label={tone.label}
      size="small"
      sx={{
        bgcolor: tone.background,
        border: `1px solid ${tone.border}`,
        color: tone.foreground,
        fontWeight: 800,
        letterSpacing: '0.01em',
      }}
    />
  );
}
