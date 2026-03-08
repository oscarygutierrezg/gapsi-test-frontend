import { useState, useEffect } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Alert, Stack, IconButton, Grid,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import SaveIcon from '@mui/icons-material/Save'
import type { SupplierRequest } from '../../types'

type ModalMode = 'create' | 'edit'

interface SupplierFormModalProps {
  open: boolean
  mode: ModalMode
  initialData?: SupplierRequest
  onClose: () => void
  onSubmit: (data: SupplierRequest) => Promise<boolean>
  formError: string | null
  onClearError: () => void
  loading: boolean
}

const emptyForm: SupplierRequest = {
  name: '', description: '', address: '',
  city: '', postalCode: '', country: '', contactEmail: '', contactPhone: '',
}

export default function SupplierFormModal({
  open, mode, initialData, onClose, onSubmit, formError, onClearError, loading,
}: SupplierFormModalProps) {
  const [form, setForm] = useState<SupplierRequest>(emptyForm)
  const [touched, setTouched] = useState({ name: false, description: false, address: false })

  useEffect(() => {
    if (open) {
      setForm(mode === 'edit' && initialData ? { ...emptyForm, ...initialData } : emptyForm)
      setTouched({ name: false, description: false, address: false })
    } else {
      onClearError()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, mode])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (formError) onClearError()
  }

  const handleBlur = (field: keyof typeof touched) =>
    setTouched(prev => ({ ...prev, [field]: true }))

  const isValid = form.name.trim() && form.description.trim() && form.address.trim()

  const handleSubmit = async () => {
    setTouched({ name: true, description: true, address: true })
    if (!isValid) return
    const success = await onSubmit(form)
    if (success) onClose()
  }

  const isEdit = mode === 'edit'

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>
          <i
            className={`fa-solid ${isEdit ? 'fa-pen-to-square' : 'fa-building'}`}
            style={{ marginRight: 8 }}
          />
          {isEdit ? 'Editar Proveedor' : 'Agregar Proveedor'}
        </span>
        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {formError && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={onClearError}>
            {formError}
          </Alert>
        )}
        <Stack spacing={2.5} sx={{ mt: 1 }}>
          {/* Campos requeridos */}
          <TextField
            label="Nombre"
            name="name"
            value={form.name}
            onChange={handleChange}
            onBlur={() => handleBlur('name')}
            error={touched.name && !form.name.trim()}
            helperText={touched.name && !form.name.trim() ? 'Campo requerido' : ''}
            required
            fullWidth
            autoFocus
          />
          <TextField
            label="Razón Social"
            name="description"
            value={form.description}
            onChange={handleChange}
            onBlur={() => handleBlur('description')}
            error={touched.description && !form.description.trim()}
            helperText={touched.description && !form.description.trim() ? 'Campo requerido' : ''}
            required
            fullWidth
          />
          <TextField
            label="Dirección"
            name="address"
            value={form.address}
            onChange={handleChange}
            onBlur={() => handleBlur('address')}
            error={touched.address && !form.address.trim()}
            helperText={touched.address && !form.address.trim() ? 'Campo requerido' : ''}
            required
            fullWidth
            multiline
            rows={2}
          />

          {/* Campos opcionales */}
          <Grid container spacing={2}>
            {/* @ts-expect-error - MUI v7 Grid type compatibility */}
            <Grid item xs={6}>
              <TextField
                label="Ciudad"
                name="city"
                value={form.city ?? ''}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            {/* @ts-expect-error - MUI v7 Grid type compatibility */}
            <Grid item xs={6}>
              <TextField
                label="Código Postal"
                name="postalCode"
                value={form.postalCode ?? ''}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            {/* @ts-expect-error - MUI v7 Grid type compatibility */}
            <Grid item xs={6}>
              <TextField
                label="País"
                name="country"
                value={form.country ?? ''}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            {/* @ts-expect-error - MUI v7 Grid type compatibility */}
            <Grid item xs={6}>
              <TextField
                label="Email de contacto"
                name="contactEmail"
                type="email"
                value={form.contactEmail ?? ''}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
            {/* @ts-expect-error - MUI v7 Grid type compatibility */}
            <Grid item xs={6}>
              <TextField
                label="Teléfono de contacto"
                name="contactPhone"
                value={form.contactPhone ?? ''}
                onChange={handleChange}
                fullWidth
              />
            </Grid>
          </Grid>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit">Cancelar</Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={loading}
          startIcon={<SaveIcon />}
          color={isEdit ? 'warning' : 'primary'}
        >
          {loading ? 'Guardando...' : isEdit ? 'Actualizar' : 'Guardar'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
