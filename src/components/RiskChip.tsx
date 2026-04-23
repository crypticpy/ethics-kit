import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';
import { riskLabel } from '../domain/toolkit';

const colorByRisk: Record<string, ChipProps['color']> = {
  'very-low': 'success',
  low: 'success',
  moderate: 'warning',
  medium: 'warning',
  substantial: 'warning',
  significant: 'warning',
  high: 'error',
  extreme: 'error',
  accessible: 'success',
  'some-concerns': 'warning',
  'major-concerns': 'error',
  incomplete: 'default',
};

export function RiskChip({ value }: { value: string }) {
  return (
    <Chip
      color={colorByRisk[value] ?? 'default'}
      label={riskLabel(value)}
      size="small"
      variant={value === 'incomplete' ? 'outlined' : 'filled'}
    />
  );
}
