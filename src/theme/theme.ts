import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#17415f',
      light: '#d7e9f4',
      dark: '#08283d',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#3f6152',
      light: '#dcebe3',
      dark: '#18392b',
      contrastText: '#ffffff',
    },
    warning: {
      main: '#b86f18',
      light: '#fff1d6',
      dark: '#6f3d00',
    },
    error: {
      main: '#a33a2f',
      light: '#f9ddda',
      dark: '#611611',
    },
    success: {
      main: '#2f6f4e',
      light: '#dff0e6',
      dark: '#123d29',
    },
    background: {
      default: '#f5f1e8',
      paper: '#fffcf4',
    },
  },
  typography: {
    fontFamily: '"Work Sans", "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontFamily: '"Source Serif 4", Georgia, serif',
      fontWeight: 700,
      letterSpacing: '-0.02em',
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
    borderRadius: 18,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(23, 65, 95, 0.12)',
          boxShadow: '0 18px 50px rgba(23, 65, 95, 0.08)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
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
  },
});
