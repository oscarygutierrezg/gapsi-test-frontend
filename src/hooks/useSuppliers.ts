/**
 * DESIGN PATTERN: Custom Hook Pattern
 * ---------------------------------------------------------------
 * Centralizes all supplier logic: paginated loading,
 * add, edit, and delete. Components receive ready data and
 * handlers without knowing Redux internally.
 * ---------------------------------------------------------------
 */
import { useEffect, useCallback } from 'react'
import {
  fetchSuppliers,
  addSupplier,
  editSupplier,
  removeSupplier,
  clearFormError,
  clearDeleteError,
  setPage,
  setSearch,
} from '../features/suppliers/suppliersSlice'
import { useAppDispatch, useAppSelector } from './useAppDispatch'
import type { SupplierRequest } from '../types'

export function useSuppliers() {
  const dispatch = useAppDispatch()
  const { items, totalElements, page, size, search, loading, formError, deleteError, globalError } =
    useAppSelector(state => state.suppliers)

  useEffect(() => {
    dispatch(fetchSuppliers({ page, size, search }))
  }, [dispatch, page, size, search])

  const handleAdd = useCallback(
    async (data: SupplierRequest) => {
      const result = await dispatch(addSupplier(data))
      return !result.type.endsWith('/rejected')
    },
    [dispatch]
  )

  const handleEdit = useCallback(
    async (id: string, data: SupplierRequest) => {
      const result = await dispatch(editSupplier({ id, data }))
      return !result.type.endsWith('/rejected')
    },
    [dispatch]
  )

  const handleDelete = useCallback(
    (id: string) => dispatch(removeSupplier(id)),
    [dispatch]
  )

  const handlePage = useCallback(
    (newPage: number) => dispatch(setPage(newPage)),
    [dispatch]
  )

  const handleSearch = useCallback(
    (searchTerm: string) => dispatch(setSearch(searchTerm)),
    [dispatch]
  )

  const handleClearFormError   = useCallback(() => dispatch(clearFormError()),   [dispatch])
  const handleClearDeleteError = useCallback(() => dispatch(clearDeleteError()), [dispatch])

  return {
    items, totalElements, page, size, search, loading,
    formError, deleteError, globalError,
    handleAdd, handleEdit, handleDelete, handlePage, handleSearch,
    handleClearFormError, handleClearDeleteError,
  }
}
