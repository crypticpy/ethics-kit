import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import FormLabel from '@mui/material/FormLabel';
import Paper from '@mui/material/Paper';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';
import { brand } from '../theme/tokens';

type Option = {
  value: string;
  label: string;
  helper?: string;
};

export function ChoiceGroup({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
}) {
  return (
    <FormControl component="fieldset" fullWidth>
      <FormLabel component="legend">{label}</FormLabel>
      <RadioGroup value={value} onChange={(event) => onChange(event.target.value)}>
        <Stack spacing={1.25}>
          {options.map((option) => {
            const selected = value === option.value;

            return (
              <Paper
                key={option.value}
                onClick={() => onChange(option.value)}
                role="presentation"
                sx={{
                  bgcolor: selected ? alpha(brand.jhu.spiritBlue, 0.18) : '#FFFFFF',
                  border: `1px solid ${selected ? brand.jhu.mediumBlue : brand.neutral.line}`,
                  cursor: 'pointer',
                  p: 1.75,
                  transition: 'border-color 160ms ease, background-color 160ms ease, transform 160ms ease',
                  '&:hover': {
                    borderColor: brand.jhu.mediumBlue,
                    transform: 'translateY(-1px)',
                  },
                }}
                variant="outlined"
              >
                <FormControlLabel
                  value={option.value}
                  control={<Radio />}
                  label={
                    <Box>
                      <Typography fontWeight={800}>{option.label}</Typography>
                      {option.helper && (
                        <Typography color="text.secondary" variant="body2">
                          {option.helper}
                        </Typography>
                      )}
                    </Box>
                  }
                  sx={{ alignItems: 'flex-start', m: 0, width: '100%' }}
                />
              </Paper>
            );
          })}
        </Stack>
      </RadioGroup>
    </FormControl>
  );
}

export function ChecklistGroup({
  label,
  values,
  options,
  onChange,
}: {
  label: string;
  values: string[];
  options: string[];
  onChange: (values: string[]) => void;
}) {
  return (
    <FormControl component="fieldset" fullWidth>
      <FormLabel component="legend">{label}</FormLabel>
      <FormGroup>
        <Stack spacing={1}>
          {options.map((option) => {
            const selected = values.includes(option);

            return (
              <Paper
                key={option}
                sx={{
                  bgcolor: selected ? alpha(brand.jhu.mintGreen, 0.2) : '#FFFFFF',
                  border: `1px solid ${selected ? brand.jhu.homewoodGreen : brand.neutral.line}`,
                  p: 1,
                }}
                variant="outlined"
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selected}
                      onChange={(event) => {
                        if (event.target.checked) onChange([...values, option]);
                        else onChange(values.filter((value) => value !== option));
                      }}
                    />
                  }
                  label={<Typography fontWeight={700}>{option}</Typography>}
                  sx={{ m: 0, width: '100%' }}
                />
              </Paper>
            );
          })}
        </Stack>
      </FormGroup>
    </FormControl>
  );
}
