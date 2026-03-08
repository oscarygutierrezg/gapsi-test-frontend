/**
 * DESIGN PATTERN: Singleton
 * ---------------------------------------------------------------
 * A single Axios instance configured with the Java backend's baseURL.
 * All app modules share this instance — interceptors are registered once.
 * ---------------------------------------------------------------
 */
import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const axiosClient = axios.create({
  baseURL: `${BASE}/gapsi-test-ecommerce`,
  timeout: 10_000,
  headers: { 'Content-Type': 'application/json' },
})

// Normaliza errores del backend Java al formato { status, message }
// Formato del backend: { code, message, errors: string[] }
// Preferimos errors[0] porque tiene el detalle real (ej. "name already exists in the database")
axiosClient.interceptors.response.use(
  response => response,
  error => {
    const data = error.response?.data
    const errorsArray: string[] = data?.errors ?? []
    const message =
      (errorsArray.length > 0 ? errorsArray.join(' | ') : null) ||
      data?.message ||
      error.message ||
      'Error desconocido'
    return Promise.reject({ status: error.response?.status ?? 0, message })
  }
)

export default axiosClient
