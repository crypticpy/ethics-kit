import { createTheme } from '@mui/material/styles';
import { brand } from './tokens';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: brand.jhu.heritageBlue,
      light: brand.jhu.spiritBlue,
      dark: '#001F4F',
      contrastText: '#ffffff',
    },
    secondary: {
      main: brand.cdc.teal,
      light: brand.jhu.mintGreen,
      dark: '#004D43',
      contrastText: '#ffffff',
    },
    warning: {
      main: brand.jhu.gold,
      light: '#FFF6D7',
      dark: '#7A5A00',
    },
    error: {
      main: brand.jhu.darkRed,
      light: '#FCE8EC',
      dark: '#671323',
    },
    success: {
      main: brand.jhu.homewoodGreen,
      light: '#E6F4EF',
      dark: '#124F3E',
    },
    background: {
      default: brand.neutral.canvas,
      paper: brand.neutral.paper,
    },
    text: {
      primary: brand.neutral.ink,
      secondary: brand.neutral.muted,
    },
    divider: brand.neutral.line,
  },
  typography: {
    fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
      letterSpacing: 0,
    },
    h2: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
      letterSpacing: 0,
    },
    h3: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
      letterSpacing: 0,
    },
    h4: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: brand.neutral.canvas,
        },
        '@media print': {
          '@page': {
            margin: '0.6in',
          },
          '.no-print': {
            display: 'none !important',
          },
          '.print-avoid-break': {
            breakInside: 'avoid',
            pageBreakInside: 'avoid',
          },
          body: {
            background: '#ffffff',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: `1px solid ${brand.neutral.line}`,
          boxShadow: '0 12px 28px rgba(0, 45, 114, 0.07)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          boxShadow: 'none',
        },
        containedPrimary: {
          '&:hover': {
            boxShadow: '0 10px 22px rgba(0, 45, 114, 0.24)',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700,
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: brand.jhu.heritageBlue,
          fontWeight: 650,
          marginBottom: 8,
          '&.Mui-focused': {
            color: brand.jhu.heritageBlue,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: brand.jhu.mediumBlue,
            borderWidth: 2,
          },
        },
      },
    },
  },
});
