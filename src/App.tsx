import { ThemeProvider, CssBaseline } from '@mui/material'
import { gapsiTheme } from './styles/theme'
import AppRouter from './router/AppRouter'

export default function App() {
  return (
    <ThemeProvider theme={gapsiTheme}>
      <CssBaseline />
      <AppRouter />
    </ThemeProvider>
  )
}
