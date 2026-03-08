/**
 * proveedoresSlice.ts — Estado Redux del módulo de suppliers
 * ---------------------------------------------------------------
 * Maneja el ciclo de vida completo del CRUD de suppliers:
 *
 *   fetchSuppliers  → GET  /v1/suppliers?page=&size=
 *   addSupplier      → POST /v1/suppliers  (409 si nombre duplicado)
 *   editSupplier     → PUT  /v1/suppliers/{id}
 *   removeSupplier   → DELETE /v1/suppliers/{uuid}
 *
 * Estado:
 *   items[]       Lista actual de la página visible
 *   totalElements Total en BD (para paginación)
 *   page / size   Parámetros de paginación actuales
 *   loading       Indicador global de carga
 *   formError     Error al agregar o editar (mostrado en el modal)
 *   deleteError   Error al eliminar (mostrado en Snackbar)
 *   globalError   Error al cargar la lista (mostrado en alerta inline)
 * ---------------------------------------------------------------
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getSuppliers, createSupplier, updateSupplier, deleteSupplier } from '../../api/suppliersApi'
import type { Supplier, SupplierRequest, PageResponse } from '../../types'

interface SuppliersState {
  items: Supplier[]
  totalElements: number
  page: number
  size: number
  search: string             // término de búsqueda
  loading: boolean
  formError: string | null   // error al agregar o editar
  deleteError: string | null // error al eliminar
  globalError: string | null // error al cargar la lista
}

const initialState: SuppliersState = {
  items: [],
  totalElements: 0,
  page: 0,
  size: 10,
  search: '',
  loading: false,
  formError: null,
  deleteError: null,
  globalError: null,
}

export const fetchSuppliers = createAsyncThunk<
  PageResponse<Supplier>,
  { page: number; size: number; search?: string },
  { rejectValue: string }
>('suppliers/fetchAll', async ({ page, size, search = '' }, { rejectWithValue }) => {
  try {
    return await getSuppliers(page, size, search)
  } catch (err: unknown) {
    const e = err as { message?: string }
    return rejectWithValue(e.message ?? 'Error al cargar suppliers')
  }
})

export const addSupplier = createAsyncThunk<
  Supplier,
  SupplierRequest,
  { rejectValue: string }
>('suppliers/add', async (data, { rejectWithValue }) => {
  try {
    return await createSupplier(data)
  } catch (err: unknown) {
    const e = err as { message?: string }
    return rejectWithValue(e.message ?? 'Error al agregar proveedor')
  }
})

export const editSupplier = createAsyncThunk<
  Supplier,
  { id: string; data: SupplierRequest },
  { rejectValue: string }
>('suppliers/edit', async ({ id, data }, { rejectWithValue }) => {
  try {
    return await updateSupplier(id, data)
  } catch (err: unknown) {
    const e = err as { message?: string }
    return rejectWithValue(e.message ?? 'Error al actualizar proveedor')
  }
})

export const removeSupplier = createAsyncThunk<
  string,
  string,
  { rejectValue: string }
>('suppliers/remove', async (id, { rejectWithValue }) => {
  try {
    await deleteSupplier(id)
    return id
  } catch (err: unknown) {
    const e = err as { message?: string }
    return rejectWithValue(e.message ?? 'Error al eliminar proveedor')
  }
})

const proveedoresSlice = createSlice({
  name: 'suppliers',
  initialState,
  reducers: {
    clearFormError:   state => { state.formError = null },
    clearDeleteError: state => { state.deleteError = null },
    setPage: (state, { payload }: { payload: number }) => { state.page = payload },
    setSearch: (state, { payload }: { payload: string }) => { 
      state.search = payload
      state.page = 0  // Resetear a la primera página al buscar
    },
  },
  extraReducers: builder => {
    builder
      // fetchSuppliers
      .addCase(fetchSuppliers.pending,   state => { state.loading = true; state.globalError = null })
      .addCase(fetchSuppliers.fulfilled, (state, { payload }) => {
        state.loading = false
        state.items = payload.content
        state.totalElements = payload.totalElements
      })
      .addCase(fetchSuppliers.rejected,  (state, { payload }) => {
        state.loading = false
        state.globalError = payload ?? 'Error desconocido'
      })
      // addSupplier
      .addCase(addSupplier.pending,   state => { state.loading = true; state.formError = null })
      .addCase(addSupplier.fulfilled, (state, { payload }) => {
        state.loading = false
        state.items = [...state.items, payload]
        state.totalElements += 1
      })
      .addCase(addSupplier.rejected,  (state, { payload }) => {
        state.loading = false
        state.formError = payload ?? 'Error desconocido'
      })
      // editSupplier — actualiza el item en la lista sin re-fetch
      .addCase(editSupplier.pending,   state => { state.loading = true; state.formError = null })
      .addCase(editSupplier.fulfilled, (state, { payload }) => {
        state.loading = false
        state.items = state.items.map(p => p.id === payload.id ? payload : p)
      })
      .addCase(editSupplier.rejected,  (state, { payload }) => {
        state.loading = false
        state.formError = payload ?? 'Error desconocido'
      })
      // removeSupplier
      .addCase(removeSupplier.pending,   state => { state.deleteError = null })
      .addCase(removeSupplier.fulfilled, (state, { payload }) => {
        state.items = state.items.filter(p => p.id !== payload)
        state.totalElements -= 1
      })
      .addCase(removeSupplier.rejected,  (state, { payload }) => {
        state.deleteError = payload ?? 'Error al eliminar el proveedor'
      })
  },
})

export const { clearFormError, clearDeleteError, setPage, setSearch } = proveedoresSlice.actions
export default proveedoresSlice.reducer
