/**
 * store.ts — Application global state
 * ---------------------------------------------------------------
 * DESIGN PATTERN: Observer (via Redux Toolkit + react-redux)
 *
 * The store acts as a centralized observable subject.
 * Components subscribed via useSelector automatically update
 * when the state changes, without direct coupling between
 * emitter and receiver.
 *
 * Registered slices:
 *   info        → welcome message and version (GET /v1/version + /v1/users/current)
 *   suppliers → paginated list, add, delete (GET|POST|DELETE /v1/suppliers)
 * ---------------------------------------------------------------
 */
import { configureStore } from '@reduxjs/toolkit'
import infoReducer from '../features/info/infoSlice'
import proveedoresReducer from '../features/suppliers/suppliersSlice'

export const store = configureStore({
  reducer: {
    info: infoReducer,
    suppliers: proveedoresReducer,
  },
})

// Tipos inferidos del store — se usan en hooks tipados
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
