import { useState } from 'react'
import {
  Box, Button, TablePagination, CircularProgress,
  Typography, Paper, Fade, Chip, Snackbar, Alert,
  Collapse, Divider, Grid, TextField, InputAdornment,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import PrintIcon from '@mui/icons-material/Print'
import SearchIcon from '@mui/icons-material/Search'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import LocationCityIcon from '@mui/icons-material/LocationCity'
import PublicIcon from '@mui/icons-material/Public'
import CalendarTodayIcon from '@mui/icons-material/CalendarToday'
import SupplierTable from './SupplierTable'
import SupplierFormModal from './SupplierFormModal'
import ErrorAlert from '../common/ErrorAlert'
import { useSuppliers } from '../../hooks/useSuppliers'
import type { Supplier, SupplierRequest } from '../../types'

/**
 * DESIGN PATTERN: Container / Smart Component
 * ---------------------------------------------------------------
 * Orchestrates data from the useSuppliers custom hook (Redux),
 * handles local modal state (create and edit), row selection
 * for the detail panel, and delegates visual rendering to
 * the Presenter SupplierTable.
 * ---------------------------------------------------------------
 */
export default function SupplierTableContainer() {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState('')

  const {
    items, totalElements, page, size, loading,
    formError, deleteError, globalError,
    handleAdd, handleEdit, handleDelete, handlePage, handleSearch,
    handleClearFormError, handleClearDeleteError,
  } = useSuppliers()

  const selectedSupplier = items.find(p => p.id === selectedId) ?? null

  const handleOpenCreate = () => {
    setEditingSupplier(null)
    setModalOpen(true)
  }

  const handleOpenEdit = (proveedor: Supplier) => {
    setEditingSupplier(proveedor)
    setModalOpen(true)
  }

  const handleCloseModal = () => {
    setModalOpen(false)
    setEditingSupplier(null)
  }

  const handleSubmit = async (data: SupplierRequest): Promise<boolean> => {
    if (editingSupplier) {
      return handleEdit(editingSupplier.id, data)
    }
    return handleAdd(data)
  }

  const handleSelect = (id: string | null) => setSelectedId(id)

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)
    // Búsqueda en tiempo real
    handleSearch(value)
  }

  const fmt = (val?: string) => val || '—'
  const fmtDate = (val?: string) => val ? new Date(val).toLocaleDateString('es-MX', { dateStyle: 'medium' }) : '—'

  return (
    <Fade in timeout={400}>
      <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1100, mx: 'auto' }}>

        {/* Header de la sección */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 1.5 }}>
          <Box
            sx={{
              width: 42, height: 42, borderRadius: 2, bgcolor: 'primary.main',
              display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 2,
            }}
          >
            <i className="fa-solid fa-people-group" style={{ color: 'white', fontSize: 18 }} />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={700} color="primary" lineHeight={1.2}>
              Administración de Proveedores
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Gapsi e-Commerce — Mantenimiento de catálogo
            </Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
            <Chip
              label={`${totalElements} proveedor${totalElements !== 1 ? 'es' : ''}`}
              color="primary"
              variant="outlined"
              size="small"
              icon={<i className="fa-solid fa-database" style={{ fontSize: 11, marginLeft: 8 }} />}
            />
          </Box>
        </Box>

        <Paper elevation={2} sx={{ p: 2.5, borderRadius: 3 }}>
          {/* Error al cargar la lista */}
          <ErrorAlert message={globalError} />

          {/* Campo de búsqueda */}
          <Box sx={{ mb: 2.5 }}>
            <TextField
              fullWidth
              placeholder="Buscar por nombre, ciudad, país, etc..."
              value={searchInput}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                ),
              }}
              sx={{ 
                '& .MuiOutlinedInput-root': { 
                  borderRadius: 2,
                  bgcolor: 'background.paper',
                }
              }}
            />
          </Box>

          {/* Barra de acciones */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2.5, gap: 1.5 }}>
            <Button
              variant="outlined"
              startIcon={<PrintIcon />}
              onClick={() => window.print()}
              sx={{ borderRadius: 2, borderColor: '#e53935', color: '#e53935', '&:hover': { bgcolor: '#ffebee' } }}
            >
              Imprimir elemento
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenCreate}
              sx={{ borderRadius: 2, boxShadow: 2, transition: 'all 0.2s ease', '&:hover': { boxShadow: 4, transform: 'translateY(-1px)' } }}
            >
              Agregar elemento
            </Button>
          </Box>

          {/* Tabla o spinner */}
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8, flexDirection: 'column', alignItems: 'center', gap: 2 }}>
              <CircularProgress size={40} />
              <Typography variant="body2" color="text.secondary">Cargando suppliers...</Typography>
            </Box>
          ) : (
            <SupplierTable
              items={items}
              selectedId={selectedId}
              onSelect={handleSelect}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          )}

          {/* Panel de detalle — se expande al seleccionar una fila */}
          <Collapse in={!!selectedSupplier} unmountOnExit>
            {selectedSupplier && (
              <Box
                sx={{
                  mt: 2, p: 2.5, borderRadius: 2,
                  border: '1px solid #90caf9',
                  bgcolor: '#f0f7ff',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5, gap: 1 }}>
                  <i className="fa-solid fa-circle-info" style={{ color: '#1976d2' }} />
                  <Typography variant="subtitle2" fontWeight={700} color="primary">
                    Detalle — {selectedSupplier.name}
                  </Typography>
                  <Chip
                    label={selectedSupplier.active ? 'Activo' : 'Inactivo'}
                    color={selectedSupplier.active ? 'success' : 'default'}
                    size="small"
                    sx={{ ml: 'auto' }}
                  />
                </Box>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  {/* @ts-expect-error - MUI v7 Grid type compatibility */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LocationCityIcon fontSize="small" color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Ciudad</Typography>
                        <Typography variant="body2">{fmt(selectedSupplier.city)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* @ts-expect-error - MUI v7 Grid type compatibility */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PublicIcon fontSize="small" color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">País</Typography>
                        <Typography variant="body2">{fmt(selectedSupplier.country)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* @ts-expect-error - MUI v7 Grid type compatibility */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <EmailIcon fontSize="small" color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Email</Typography>
                        <Typography variant="body2" noWrap>{fmt(selectedSupplier.contactEmail)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* @ts-expect-error - MUI v7 Grid type compatibility */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <PhoneIcon fontSize="small" color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Teléfono</Typography>
                        <Typography variant="body2">{fmt(selectedSupplier.contactPhone)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* @ts-expect-error - MUI v7 Grid type compatibility */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon fontSize="small" color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Registrado</Typography>
                        <Typography variant="body2">{fmtDate(selectedSupplier.createdAt)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                  {/* @ts-expect-error - MUI v7 Grid type compatibility */}
                  <Grid item xs={12} sm={6} md={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CalendarTodayIcon fontSize="small" color="action" />
                      <Box>
                        <Typography variant="caption" color="text.secondary">Actualizado</Typography>
                        <Typography variant="body2">{fmtDate(selectedSupplier.updatedAt)}</Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Collapse>

          {/* Paginación */}
          <TablePagination
            component="div"
            count={totalElements}
            page={page}
            onPageChange={(_, newPage) => handlePage(newPage)}
            rowsPerPage={size}
            onRowsPerPageChange={() => {}}
            rowsPerPageOptions={[size]}
            labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
            labelRowsPerPage="Filas:"
            sx={{ borderTop: '1px solid #e0e0e0', mt: 1 }}
          />
        </Paper>

        {/* Modal agregar / editar proveedor */}
        <SupplierFormModal
          open={modalOpen}
          mode={editingSupplier ? 'edit' : 'create'}
          initialData={editingSupplier
            ? {
                name:         editingSupplier.name,
                description:  editingSupplier.description,
                address:      editingSupplier.address,
                city:         editingSupplier.city,
                postalCode:   editingSupplier.postalCode,
                country:      editingSupplier.country,
                contactEmail: editingSupplier.contactEmail,
                contactPhone: editingSupplier.contactPhone,
              }
            : undefined
          }
          onClose={handleCloseModal}
          onSubmit={handleSubmit}
          formError={formError}
          onClearError={handleClearFormError}
          loading={loading}
        />

        {/* Snackbar para error al eliminar */}
        <Snackbar
          open={!!deleteError}
          autoHideDuration={5000}
          onClose={handleClearDeleteError}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity="error"
            onClose={handleClearDeleteError}
            variant="filled"
            sx={{ minWidth: 320 }}
          >
            {deleteError}
          </Alert>
        </Snackbar>
      </Box>
    </Fade>
  )
}
