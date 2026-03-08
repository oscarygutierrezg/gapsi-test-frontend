/**
 * Cliente GraphQL — conecta al endpoint /graphql del backend Java.
 *
 * Schema disponible (introspección confirmada):
 *   Queries:   suppliers(search, page, size), supplier(id), currentUser, version
 *   Mutations: createSupplier(input), updateSupplier(id, input), deleteSupplier(id)
 *
 * Activar con: VITE_USE_GRAPHQL=true en .env
 */
import { GraphQLClient, gql } from 'graphql-request'
import type { Supplier, AppInfo, PageResponse, SupplierRequest } from '../types'

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'
const GRAPHQL_URL = `${BASE}/gapsi-test-ecommerce/graphql`

// Singleton del cliente GraphQL
const graphqlClient = new GraphQLClient(GRAPHQL_URL, {
  headers: { 'Content-Type': 'application/json' },
})

// ─── Queries ─────────────────────────────────────────────────────────────────

const GQL_VERSION = gql`
  query GetVersion {
    version {
      version
      name
      description
    }
  }
`

const GQL_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      id
      firstName: first_name
      lastName: last_name
      email
    }
  }
`

const GQL_GET_SUPPLIERS = gql`
  query GetSuppliers($page: Int, $size: Int, $search: String) {
    suppliers(page: $page, size: $size, search: $search) {
      content {
        id
        name
        description
        address
        city
        country
        contactEmail
        contactPhone
        active
        createdAt
        updatedAt
      }
      totalElements
      totalPages
    }
  }
`

// ─── Mutations ───────────────────────────────────────────────────────────────

const GQL_CREATE_SUPPLIER = gql`
  mutation CreateSupplier($input: SupplierInput!) {
    createSupplier(input: $input) {
      id
      name
      description
      address
      city
      country
      active
    }
  }
`

const GQL_DELETE_SUPPLIER = gql`
  mutation DeleteSupplier($id: ID!) {
    deleteSupplier(id: $id)
  }
`

// ─── Mappers ─────────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mapGqlSupplier = (s: any): Supplier => ({
  id:           s.id,
  name:         s.name,
  description:  s.description ?? '',
  address:      s.address ?? '',
  city:         s.city,
  country:      s.country,
  postalCode:   s.postalCode,
  contactEmail: s.contactEmail,
  contactPhone: s.contactPhone,
  active:       s.active ?? true,
  createdAt:    s.createdAt,
  updatedAt:    s.updatedAt,
})

// ─── Funciones exportadas ────────────────────────────────────────────────────

export const gqlGetInfo = async (): Promise<AppInfo> => {
  const [verData, userData] = await Promise.all([
    graphqlClient.request<{ version: { version: string } }>(GQL_VERSION),
    graphqlClient.request<{ currentUser: { firstName?: string; lastName?: string } | null }>(GQL_CURRENT_USER).catch(() => null),
  ])
  const firstName = userData?.currentUser?.firstName ?? 'Candidato'
  const lastName  = userData?.currentUser?.lastName  ?? '01'
  return {
    mensaje: `Bienvenido ${firstName} ${lastName}`,
    version: verData.version.version,
  }
}

export const gqlGetSuppliers = async (page: number, size: number): Promise<PageResponse<Supplier>> => {
  const data = await graphqlClient.request<{
    suppliers: {
      content: unknown[]
      totalElements: number
      totalPages: number
    }
  }>(GQL_GET_SUPPLIERS, { page, size, search: '' })

  return {
    content:       data.suppliers.content.map(mapGqlSupplier),
    totalElements: data.suppliers.totalElements,
    totalPages:    data.suppliers.totalPages,
    size,
    number:        page,
  }
}

export const gqlCreateSupplier = async (input: SupplierRequest): Promise<Supplier> => {
  const data = await graphqlClient.request<{ createSupplier: unknown }>(GQL_CREATE_SUPPLIER, { input })
  return mapGqlSupplier(data.createSupplier)
}

export const gqlDeleteSupplier = async (id: string): Promise<void> => {
  await graphqlClient.request(GQL_DELETE_SUPPLIER, { id })
}

export const gqlUpdateSupplier = async (id: string, input: SupplierRequest): Promise<Supplier> => {
  const data = await graphqlClient.request<{ updateSupplier: unknown }>(
    gql`mutation UpdateSupplier($id: ID!, $input: SupplierInput!) {
      updateSupplier(id: $id, input: $input) {
        id name description address city country postalCode contactEmail contactPhone active createdAt updatedAt
      }
    }`,
    { id, input }
  )
  return mapGqlSupplier(data.updateSupplier)
}

export default graphqlClient
