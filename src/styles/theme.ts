import { createTheme } from '@mui/material/styles'

export const gapsiTheme = createTheme({
  palette: {
    primary:    { main: '#1a6bbf' },
    secondary:  { main: '#e53935' },
    background: { default: '#f0f2f5' },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: { fontWeight: 700 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { textTransform: 'none', borderRadius: 8 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: { fontWeight: 700, backgroundColor: '#f5f5f5' },
      },
    },
  },
})
