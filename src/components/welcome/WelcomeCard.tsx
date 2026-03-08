import {
  Card, CardContent, Typography, Button,
  CircularProgress, Box, Divider, Fade, Zoom, Grow,
} from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

interface WelcomeCardProps {
  mensaje: string
  version: string
  loading: boolean
  onContinue: () => void
}

/**
 * PATRON DE DISEÑO: Presenter / Dumb Component
 * ---------------------------------------------------------------
 * Componente de solo presentación. No tiene acceso a Redux ni a
 * React Router. Recibe todos sus datos y callbacks via props.
 * Esto lo hace fácil de probar y reutilizar en distintos contextos.
 * ---------------------------------------------------------------
 */
export default function WelcomeCard({ mensaje, version, loading, onContinue }: WelcomeCardProps) {
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress size={52} thickness={4} />
      </Box>
    )
  }

  return (
    // Fade de entrada al montar el componente
    <Fade in timeout={600}>
      <Card
        sx={{
          maxWidth: 420,
          mx: 'auto',
          mt: 8,
          boxShadow: 6,
          borderRadius: 3,
          overflow: 'visible',
          transition: 'box-shadow 0.3s ease, transform 0.3s ease',
          '&:hover': {
            boxShadow: 12,
            transform: 'translateY(-4px)',
          },
        }}
      >
        {/* Header de la card */}
        <Box
          sx={{
            bgcolor: 'primary.main',
            py: 1.5,
            px: 2.5,
            borderRadius: '12px 12px 0 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              component="img"
              src="http://grupoasesores.com.mx/img/logo.png"
              alt="Gapsi"
              sx={{
                height: 28,
                filter: 'brightness(0) invert(1)',
                opacity: 0.9,
              }}
              onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <Typography variant="subtitle2" color="white" fontWeight={600} letterSpacing={0.5}>
              e-Commerce Gapsi
            </Typography>
          </Box>
          <i className="fa-solid fa-ellipsis-vertical" style={{ color: 'rgba(255,255,255,0.8)' }} />
        </Box>

        <CardContent sx={{ textAlign: 'center', py: 4, px: 4 }}>
          {/* Avatar del candidato con animación Zoom */}
          <Zoom in timeout={500}>
            <Box
              component="img"
              src="https://mockmind-api.uifaces.co/content/human/80.jpg"
              alt="Candidato"
              sx={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                border: '4px solid',
                borderColor: 'primary.main',
                objectFit: 'cover',
                mx: 'auto',
                mb: 3,
                display: 'block',
                boxShadow: '0 4px 14px rgba(25,118,210,0.25)',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'scale(1.05)' },
              }}
            />
          </Zoom>

          {/* Mensaje de bienvenida con animación Grow */}
          <Grow in timeout={700}>
            <Box>
              <Typography variant="h5" fontWeight={600} gutterBottom color="text.primary">
                {mensaje}
              </Typography>
              <Button
                variant="contained"
                size="large"
                onClick={onContinue}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  mt: 3,
                  px: 6,
                  py: 1.2,
                  borderRadius: 3,
                  fontWeight: 600,
                  fontSize: '1rem',
                  boxShadow: 3,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    boxShadow: 6,
                    transform: 'scale(1.04)',
                  },
                }}
              >
                Continuar
              </Button>
            </Box>
          </Grow>
        </CardContent>

        <Divider />

        {/* Footer con versión */}
        <Box
          sx={{
            px: 2.5,
            py: 1,
            display: 'flex',
            justifyContent: 'flex-end',
            bgcolor: '#fafafa',
            borderRadius: '0 0 12px 12px',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            <i className="fa-solid fa-code-branch" style={{ marginRight: 4 }} />
            versión {version}
          </Typography>
        </Box>
      </Card>
    </Fade>
  )
}
