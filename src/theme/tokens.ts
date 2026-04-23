export const brand = {
  jhu: {
    heritageBlue: '#002D72',
    spiritBlue: '#68ACE5',
    mediumBlue: '#0077D8',
    harborBlue: '#4E97E0',
    gold: '#F1C400',
    homewoodGreen: '#008767',
    mintGreen: '#86C8BC',
    darkRed: '#A6192E',
    redOrange: '#F56600',
    sable: '#31261D',
    white: '#FFFFFF',
  },
  cdc: {
    blue: '#005EAA',
    teal: '#00695C',
    slate: '#29434E',
    amber: '#FBAB18',
  },
  neutral: {
    canvas: '#F6F8FB',
    wash: '#EDF4FA',
    paper: '#FFFFFF',
    line: '#D8E1EA',
    muted: '#627386',
    ink: '#1D2733',
  },
} as const;

export type RiskTone = {
  label: string;
  foreground: string;
  background: string;
  border: string;
  accent: string;
};

export const riskTones: Record<string, RiskTone> = {
  incomplete: {
    label: 'Incomplete',
    foreground: '#4A5563',
    background: '#F3F5F7',
    border: '#D4DCE5',
    accent: '#8A97A6',
  },
  'very-low': {
    label: 'Very Low',
    foreground: '#124F3E',
    background: '#E6F4EF',
    border: '#A8D7C9',
    accent: brand.jhu.homewoodGreen,
  },
  low: {
    label: 'Low',
    foreground: '#124F3E',
    background: '#E6F4EF',
    border: '#A8D7C9',
    accent: brand.jhu.homewoodGreen,
  },
  accessible: {
    label: 'Accessible',
    foreground: '#124F3E',
    background: '#E6F4EF',
    border: '#A8D7C9',
    accent: brand.jhu.homewoodGreen,
  },
  moderate: {
    label: 'Moderate',
    foreground: '#5B4300',
    background: '#FFF6D7',
    border: '#EBCB5E',
    accent: brand.jhu.gold,
  },
  medium: {
    label: 'Medium',
    foreground: '#5B4300',
    background: '#FFF6D7',
    border: '#EBCB5E',
    accent: brand.jhu.gold,
  },
  substantial: {
    label: 'Substantial',
    foreground: '#5B4300',
    background: '#FFF6D7',
    border: '#EBCB5E',
    accent: brand.jhu.gold,
  },
  'some-concerns': {
    label: 'Some Concerns',
    foreground: '#5B4300',
    background: '#FFF6D7',
    border: '#EBCB5E',
    accent: brand.jhu.gold,
  },
  significant: {
    label: 'Significant',
    foreground: '#6D2500',
    background: '#FFF0E6',
    border: '#F5A26D',
    accent: brand.jhu.redOrange,
  },
  high: {
    label: 'High',
    foreground: '#671323',
    background: '#FCE8EC',
    border: '#E59AAA',
    accent: brand.jhu.darkRed,
  },
  extreme: {
    label: 'Extreme',
    foreground: '#FFFFFF',
    background: brand.jhu.darkRed,
    border: '#671323',
    accent: brand.jhu.darkRed,
  },
  'major-concerns': {
    label: 'Major Concerns',
    foreground: '#671323',
    background: '#FCE8EC',
    border: '#E59AAA',
    accent: brand.jhu.darkRed,
  },
  'very-narrow': {
    label: 'Very Narrow',
    foreground: brand.jhu.heritageBlue,
    background: '#E8F2FC',
    border: '#BFD9F2',
    accent: brand.jhu.mediumBlue,
  },
  limited: {
    label: 'Limited',
    foreground: brand.jhu.heritageBlue,
    background: '#E8F2FC',
    border: '#BFD9F2',
    accent: brand.jhu.mediumBlue,
  },
  broad: {
    label: 'Broad',
    foreground: '#671323',
    background: '#FCE8EC',
    border: '#E59AAA',
    accent: brand.jhu.darkRed,
  },
};

export function getRiskTone(value: string): RiskTone {
  return riskTones[value] ?? riskTones.incomplete;
}
