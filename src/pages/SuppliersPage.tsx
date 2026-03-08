import { Box } from '@mui/material'
import AppHeader from '../components/common/AppHeader'
import SupplierTableContainer from '../components/suppliers/SupplierTableContainer'

export default function SuppliersPage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppHeader showTitle />
      <SupplierTableContainer />
    </Box>
  )
}
