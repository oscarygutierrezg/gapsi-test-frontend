import { AppBar, Toolbar, Typography, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'

interface AppHeaderProps {
  showTitle?: boolean
}

/**
 * Componente Presenter puro — Header reutilizable con logo oficial de Gapsi.
 * Logo provisto por: http://grupoasesores.com.mx/img/logo.png
 * Click en el logo navega a la página principal (/).
 */
export default function AppHeader({ showTitle = true }: AppHeaderProps) {
  const navigate = useNavigate()

  return (
    <AppBar
      position="static"
      elevation={3}
      sx={{
        background: 'linear-gradient(90deg, #1565c0 0%, #1976d2 60%, #1e88e5 100%)',
        transition: 'background 0.3s ease',
      }}
    >
      <Toolbar sx={{ gap: 1.5 }}>
        <Box
          component="img"
          src="http://grupoasesores.com.mx/img/logo.png"
          alt="Gapsi Logo"
          onClick={() => navigate('/')}
          sx={{
            height: 38,
            filter: 'brightness(0) invert(1)',
            cursor: 'pointer',
            transition: 'transform 0.3s ease, opacity 0.2s ease',
            '&:hover': { transform: 'scale(1.08)', opacity: 0.85 },
          }}
          onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        {showTitle && (
          <Typography
            variant="h6"
            component="div"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: 1,
              textTransform: 'uppercase',
              fontSize: '1rem',
            }}
          >
            e-Commerce Gapsi
          </Typography>
        )}
        <Typography variant="caption" sx={{ opacity: 0.7 }}>
          <i className="fa-solid fa-store" style={{ marginRight: 4 }} />
          Suppliers
        </Typography>
      </Toolbar>
    </AppBar>
  )
}
