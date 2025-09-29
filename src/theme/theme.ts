import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6425fe',
      light: '#8a5cff',
      dark: '#4a1bb8',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#84828a',
      light: '#a09ea5',
      dark: '#5c5a61',
      contrastText: '#ffffff'
    },
    background: {
      default: '#f7f6f9',
      paper: '#ffffff'
    },
    text: {
      primary: '#2c2c2c',
      secondary: '#838383'
    },
    success: {
      main: '#77b900',
      light: '#92d633',
      dark: '#5a8a00',
      contrastText: '#ffffff'
    },
    error: {
      main: '#ff2f2f',
      light: '#ff6b6b',
      dark: '#cc0000',
      contrastText: '#ffffff'
    },
    warning: {
      main: '#ff8a00',
      light: '#ffb347',
      dark: '#cc6e00',
      contrastText: '#ffffff'
    },
    grey: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827'
    }
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '-0.02em'
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: '-0.01em'
    },
    h3: {
      fontSize: '1.25rem',
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: '-0.01em'
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.5,
      letterSpacing: '0.01em'
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.43,
      letterSpacing: '0.01em'
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 500,
      lineHeight: 1.66,
      letterSpacing: '0.02em'
    }
  },
  shape: {
    borderRadius: 8
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0px 10px 70px rgba(100, 37, 254, 0.04)',
          borderRadius: '12px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0px 20px 80px rgba(100, 37, 254, 0.08)',
            transform: 'translateY(-2px)'
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '8px',
          fontWeight: 500,
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
          }
        }
      }
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFeatureSettings: '"cv02", "cv03", "cv04", "cv11"'
        }
      }
    }
  }
});

export default theme;