import type { CSSProperties } from 'react'
import { List } from 'react-window'
import {
  Box, Table, TableHead, TableRow, TableCell,
  IconButton, Tooltip, Typography, Chip,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp'
import type { Supplier } from '../../types'

interface SupplierTableProps {
  items: Supplier[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onEdit: (proveedor: Supplier) => void
  onDelete: (id: string) => void
}

interface RowExtraProps {
  items: Supplier[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onEdit: (proveedor: Supplier) => void
  onDelete: (id: string) => void
}

type RowComponentFullProps = {
  ariaAttributes: {
    'aria-posinset': number
    'aria-setsize': number
    role: 'listitem'
  }
  index: number
  style: CSSProperties
} & RowExtraProps

const ROW_HEIGHT = 60

/**
 * DESIGN PATTERN: Presenter / Dumb Component with Virtual Scroll
 * ---------------------------------------------------------------
 * Uses react-window v2 List with rowComponent to render only
 * visible rows in the viewport. Ideal for large lists.
 * Has no state of its own or Redux access; receives everything via props.
 * Displays all attributes from the backend's SupplierResponse DTO.
 * ---------------------------------------------------------------
 */
function SupplierRow({ index, style, items, selectedId, onSelect, onEdit, onDelete, ariaAttributes }: RowComponentFullProps) {
  const p = items[index]
  const isEven = index % 2 === 0
  const isSelected = selectedId === p.id

  return (
    <Box
      style={style}
      {...ariaAttributes}
      onClick={() => onSelect(isSelected ? null : p.id)}
      sx={{
        display: 'flex',
        alignItems: 'center',
        bgcolor: isSelected ? '#e3f2fd' : isEven ? 'white' : '#fafafa',
        borderBottom: '1px solid #e0e0e0',
        px: 1,
        cursor: 'pointer',
        '&:hover': { bgcolor: isSelected ? '#bbdefb' : '#e3f2fd', transition: 'background 0.2s' },
      }}
    >
      <Box sx={{ width: '15%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontWeight={500}>{p.name}</Typography>
      </Box>
      <Box sx={{ width: '15%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap color="text.secondary" fontSize="0.8rem">{p.description}</Typography>
      </Box>
      <Box sx={{ width: '10%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontSize="0.75rem">{p.city || '-'}</Typography>
      </Box>
      <Box sx={{ width: '8%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontSize="0.75rem">{p.country || '-'}</Typography>
      </Box>
      <Box sx={{ width: '12%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontSize="0.75rem">{p.address || '-'}</Typography>
      </Box>
      <Box sx={{ width: '7%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontSize="0.75rem">{p.postalCode || '-'}</Typography>
      </Box>
      <Box sx={{ width: '10%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontSize="0.7rem">{p.contactEmail || '-'}</Typography>
      </Box>
      <Box sx={{ width: '9%', px: 0.5, overflow: 'hidden' }}>
        <Typography variant="body2" noWrap fontSize="0.7rem">{p.contactPhone || '-'}</Typography>
      </Box>
      <Box sx={{ width: '6%', px: 0.5, display: 'flex', justifyContent: 'center' }}>
        <Chip
          label={p.active ? 'Sí' : 'No'}
          size="small"
          color={p.active ? 'success' : 'default'}
          sx={{ fontSize: '0.65rem', height: 20, minWidth: 40 }}
        />
      </Box>
      {/* Acciones */}
      <Box
        sx={{ width: '8%', px: 0.5, display: 'flex', justifyContent: 'center', gap: 0.5 }}
        onClick={e => e.stopPropagation()}
      >
        <Tooltip title={isSelected ? 'Cerrar detalle' : 'Ver detalle'}>
          <IconButton size="small" onClick={e => { e.stopPropagation(); onSelect(isSelected ? null : p.id) }}>
            {isSelected ? <KeyboardArrowUpIcon fontSize="small" /> : <KeyboardArrowDownIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
        <Tooltip title="Editar proveedor">
          <IconButton
            color="primary"
            size="small"
            onClick={() => onEdit(p)}
            aria-label={`editar ${p.name}`}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Eliminar proveedor">
          <IconButton
            color="error"
            size="small"
            onClick={() => onDelete(p.id)}
            aria-label={`eliminar ${p.name}`}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  )
}

export default function SupplierTable({ items, selectedId, onSelect, onEdit, onDelete }: SupplierTableProps) {
  if (!items.length) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <i className="fa-solid fa-box-open fa-3x" style={{ color: '#bdbdbd' }} />
        <Typography color="text.secondary" sx={{ mt: 2 }}>
          Sin suppliers registrados
        </Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ width: '100%', border: '1px solid #e0e0e0', borderRadius: 1, overflow: 'hidden' }}>
      {/* Header fijo */}
      <Table component="div" size="small">
        <TableHead component="div">
          <TableRow component="div" sx={{ display: 'flex', bgcolor: '#f5f5f5' }}>
            <TableCell component="div" sx={{ width: '15%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Nombre</TableCell>
            <TableCell component="div" sx={{ width: '15%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Razón Social</TableCell>
            <TableCell component="div" sx={{ width: '10%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Ciudad</TableCell>
            <TableCell component="div" sx={{ width: '8%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>País</TableCell>
            <TableCell component="div" sx={{ width: '12%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Dirección</TableCell>
            <TableCell component="div" sx={{ width: '7%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>C.P.</TableCell>
            <TableCell component="div" sx={{ width: '10%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Email</TableCell>
            <TableCell component="div" sx={{ width: '9%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Teléfono</TableCell>
            <TableCell component="div" sx={{ width: '6%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Activo</TableCell>
            <TableCell component="div" sx={{ width: '8%', fontWeight: 700, fontSize: '0.75rem', px: 0.5 }}>Acciones</TableCell>
          </TableRow>
        </TableHead>
      </Table>

      {/* Cuerpo virtualizado — react-window v2 */}
      <Box sx={{ height: 400, overflowX: 'auto' }}>
        <Box sx={{ minWidth: 1200 }}>
          <List<RowExtraProps>
            rowComponent={SupplierRow}
            rowCount={items.length}
          rowHeight={ROW_HEIGHT}
          rowProps={{ items, selectedId, onSelect, onEdit, onDelete }}
          defaultHeight={400}
          style={{ overflowX: 'hidden', height: '100%', width: '100%' }}
        />
        </Box>
      </Box>
    </Box>
  )
}
