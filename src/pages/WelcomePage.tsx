import { useNavigate } from 'react-router-dom'
import { Box } from '@mui/material'
import { useAppInfo } from '../hooks/useAppInfo'
import WelcomeCard from '../components/welcome/WelcomeCard'
import ErrorAlert from '../components/common/ErrorAlert'

/**
 * PATRON DE DISEÑO: Container / Smart Component
 * ---------------------------------------------------------------
 * Orquesta datos (via custom hook useAppInfo) y navegación.
 * Toda la lógica de estado y efectos vive aquí.
 * El Presenter (WelcomeCard) solo recibe props limpias.
 * ---------------------------------------------------------------
 */
export default function WelcomePage() {
  const navigate = useNavigate()
  const { mensaje, version, loading, error } = useAppInfo()

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', py: 2 }}>
      <ErrorAlert message={error} />
      <WelcomeCard
        mensaje={mensaje}
        version={version}
        loading={loading}
        onContinue={() => navigate('/suppliers')}
      />
    </Box>
  )
}
