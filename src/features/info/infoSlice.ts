/**
 * infoSlice.ts — Estado Redux para los datos de la Welcome Page
 * ---------------------------------------------------------------
 * Combina dos llamadas en paralelo al backend:
 *   GET /v1/version       → versión de la aplicación
 *   GET /v1/users/current → nombre del usuario actual
 *
 * El resultado se normaliza en AppInfo:
 *   { mensaje: "Bienvenido {firstName} {lastName}", version: "x.x.x" }
 * ---------------------------------------------------------------
 */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { getInfo } from '../../api/suppliersApi'
import type { AppInfo } from '../../types'

interface InfoState {
  data: AppInfo | null
  loading: boolean
  error: string | null
}

const initialState: InfoState = {
  data: null,
  loading: false,
  error: null,
}

export const fetchInfo = createAsyncThunk<AppInfo, void, { rejectValue: string }>(
  'info/fetchInfo',
  async (_, { rejectWithValue }) => {
    try {
      return await getInfo()
    } catch (err: unknown) {
      const e = err as { message?: string }
      return rejectWithValue(e.message ?? 'Error al obtener información')
    }
  }
)

const infoSlice = createSlice({
  name: 'info',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchInfo.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchInfo.fulfilled, (state, { payload }) => {
        state.loading = false
        state.data = payload
      })
      .addCase(fetchInfo.rejected, (state, { payload }) => {
        state.loading = false
        state.error = payload ?? 'Error desconocido'
      })
  },
})

export default infoSlice.reducer
