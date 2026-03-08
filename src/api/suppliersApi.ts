/**
 * DESIGN PATTERN: Adapter
 * ---------------------------------------------------------------
 * Data access layer — suppliersApi.ts
 *
 * Adapts backend responses (snake_case) to the format expected
 * by the frontend (camelCase) using mapper functions:
 *   - mapSupplier(): converts snake_case → camelCase (e.g. postal_code → postalCode)
 *   - toBackendRequest(): converts camelCase → snake_case for requests
 *
 * Centralizes all HTTP calls to the Java backend.
 * Supports two modes configurable via .env:
 *
 *   VITE_USE_GRAPHQL=false (default) → REST Axios
 *     GET    /v1/version             → app version
 *     GET    /v1/users/current       → current user
 *     GET    /v1/suppliers?page&size&search → paginated list with search
 *     POST   /v1/suppliers           → create supplier
 *     PUT    /v1/suppliers/{id}      → update supplier
 *     DELETE /v1/suppliers/{id}      → delete supplier (soft delete)
 *
 *   VITE_USE_GRAPHQL=true → GraphQL (/graphql)
 *     Query:    version, currentUser, suppliers(page, size, search)
 *     Mutation: createSupplier(input), updateSupplier(id, input), deleteSupplier(id)
 * ---------------------------------------------------------------
 */
import type { AppInfo, PageResponse, Supplier, SupplierRequest, VersionResponse, UserResponse } from '../types'
import axiosClient from './axiosClient'
import { gqlGetInfo, gqlGetSuppliers, gqlCreateSupplier, gqlDeleteSupplier, gqlUpdateSupplier } from './graphqlClient'

const USE_GRAPHQL = import.meta.env.VITE_USE_GRAPHQL === 'true'

// ─── Mappers REST (snake_case ↔ camelCase) ────────────────────────────────────

// Backend → Frontend: convierte snake_case a camelCase
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapSupplier = (s: any): Supplier => ({
  id:           s.id,
  name:         s.name,
  description:  s.description ?? '',
  address:      s.address ?? '',
  city:         s.city,
  postalCode:   s.postal_code ?? s.postalCode,
  country:      s.country,
  contactEmail: s.contact_email ?? s.contactEmail,
  contactPhone: s.contact_phone ?? s.contactPhone,
  active:       s.active ?? true,
  createdAt:    s.created_at ?? s.createdAt,
  updatedAt:    s.updated_at ?? s.updatedAt,
})

// Frontend → Backend: convierte camelCase a snake_case
const toBackendRequest = (data: SupplierRequest) => ({
  name:          data.name,
  description:   data.description,
  address:       data.address,
  city:          data.city,
  postal_code:   data.postalCode,
  country:       data.country,
  contact_email: data.contactEmail,
  contact_phone: data.contactPhone,
})

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapPage = (data: any): PageResponse<Supplier> => ({
  content:       (data.content ?? []).map(mapSupplier),
  totalElements: data.total_elements ?? data.totalElements ?? 0,
  totalPages:    data.total_pages    ?? data.totalPages    ?? 0,
  size:          data.size           ?? 10,
  number:        data.number         ?? 0,
})

// ─── getInfo: combina /v1/version + /v1/users/current ────────────────────────

const restGetInfo = async (): Promise<AppInfo> => {
  const [verRes, userRes] = await Promise.all([
    axiosClient.get<VersionResponse>('/v1/version'),
    axiosClient.get<UserResponse>('/v1/users/current').catch(() => null),
  ])
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const firstName = (userRes?.data as any)?.first_name ?? (userRes?.data as any)?.firstName ?? 'Candidato'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lastName  = (userRes?.data as any)?.last_name  ?? (userRes?.data as any)?.lastName  ?? '01'
  return {
    mensaje: `Bienvenido ${firstName} ${lastName}`,
    version: verRes.data.version,
  }
}

export const getInfo = (): Promise<AppInfo> =>
  USE_GRAPHQL ? gqlGetInfo() : restGetInfo()

// ─── getSuppliers ───────────────────────────────────────────────────────────

export const getSuppliers = (page: number, size: number, search = ''): Promise<PageResponse<Supplier>> =>
  USE_GRAPHQL
    ? gqlGetSuppliers(page, size)
    : axiosClient.get('/v1/suppliers', { params: { page, size, search } }).then(r => mapPage(r.data))

// ─── createSupplier ─────────────────────────────────────────────────────────

export const createSupplier = (data: SupplierRequest): Promise<Supplier> =>
  USE_GRAPHQL
    ? gqlCreateSupplier(data)
    : axiosClient.post('/v1/suppliers', toBackendRequest(data)).then(r => mapSupplier(r.data))

// ─── updateSupplier ──────────────────────────────────────────────────────────

export const updateSupplier = (id: string, data: SupplierRequest): Promise<Supplier> =>
  USE_GRAPHQL
    ? gqlUpdateSupplier(id, data)
    : axiosClient.put(`/v1/suppliers/${id}`, toBackendRequest(data)).then(r => mapSupplier(r.data))

// ─── deleteSupplier ──────────────────────────────────────────────────────────

export const deleteSupplier = (id: string): Promise<void> =>
  USE_GRAPHQL
    ? gqlDeleteSupplier(id)
    : axiosClient.delete(`/v1/suppliers/${id}`).then(() => undefined)
