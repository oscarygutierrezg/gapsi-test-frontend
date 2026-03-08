/**
 * PATRON DE DISEÑO: Custom Hook Pattern
 * ---------------------------------------------------------------
 * Encapsula la lógica de selección y dispatch relacionada con
 * el endpoint /info. El componente consumidor no sabe nada sobre
 * Redux ni Axios — solo recibe datos y estado de carga.
 * ---------------------------------------------------------------
 */
import { useEffect } from 'react'
import { fetchInfo } from '../features/info/infoSlice'
import { useAppDispatch, useAppSelector } from './useAppDispatch'

export function useAppInfo() {
  const dispatch = useAppDispatch()
  const { data, loading, error } = useAppSelector(state => state.info)

  useEffect(() => {
    dispatch(fetchInfo())
  }, [dispatch])

  return {
    mensaje: data?.mensaje ?? '',
    version: data?.version ?? '',
    loading,
    error,
  }
}
