/**
 * types/index.ts
 * ---------------------------------------------------------------
 * Definiciones de tipos TypeScript usados en toda la aplicación.
 * Los tipos internos ahora usan nomenclatura en inglés alineada
 * directamente con el backend para simplificar el mapeo.
 * ---------------------------------------------------------------
 */

// ─── Entidad principal (mapeada desde SupplierResponse del backend) ───────────
export interface Supplier {
  id: string                 // UUID
  name: string               // Nombre del proveedor
  description: string        // Descripción / Razón social
  address: string            // Dirección
  city?: string              // Ciudad
  postalCode?: string        // Código postal
  country?: string           // País
  contactEmail?: string      // Email de contacto
  contactPhone?: string      // Teléfono de contacto
  active: boolean            // Estado activo/inactivo
  createdAt: string          // Fecha de creación
  updatedAt: string          // Fecha de actualización
}

// ─── DTO de creación/edición (mapeado a SupplierRequest del backend) ─────────
export interface SupplierRequest {
  name: string               // Nombre (requerido)
  description: string        // Descripción (requerido en la UI)
  address: string            // Dirección (requerido en la UI)
  city?: string              // Ciudad (opcional)
  postalCode?: string        // Código postal (opcional)
  country?: string           // País (opcional)
  contactEmail?: string      // Email de contacto (opcional)
  contactPhone?: string      // Teléfono de contacto (opcional)
}

// ─── Respuesta paginada (Spring Page) ────────────────────────────────────────
// REST responde en snake_case; el mapeo a camelCase ocurre en proveedoresApi.ts
export interface PageResponse<T> {
  content: T[]
  totalElements: number  // REST: total_elements
  totalPages: number     // REST: total_pages
  size: number
  number: number         // Número de página actual (0-based)
}

// ─── Respuesta de GET /v1/version ─────────────────────────────────────────────
export interface VersionResponse {
  version: string      // ej. "0.0.1-SNAPSHOT"
  name: string         // ej. "gapsi-test-ecommerce"
  description: string  // ej. "Microservice for e-commerce test - GAPSI"
}

// ─── Respuesta de GET /v1/users/current ──────────────────────────────────────
// REST devuelve snake_case; se accede con any en proveedoresApi para mayor robustez
export interface UserResponse {
  id: string
  firstName: string  // REST: first_name
  lastName: string   // REST: last_name
  email: string
  active: boolean
}

// ─── Datos combinados para la Welcome Page ───────────────────────────────────
// Construido en proveedoresApi.restGetInfo() a partir de version + currentUser
export interface AppInfo {
  mensaje: string  // "Bienvenido {firstName} {lastName}"
  version: string  // de VersionResponse.version
}

// ─── Error normalizado del backend ───────────────────────────────────────────
// Formato del backend: { code, message, errors: string[] }
// El interceptor de axiosClient.ts extrae errors[0] como message principal
export interface ApiError {
  status: number
  message: string
}
