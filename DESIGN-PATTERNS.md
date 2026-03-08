# Implemented Design Patterns

**Project:** Gapsi e-Commerce Frontend  
**Author:** Oscar Gutiérrez  
**Date:** March 8, 2026

---

## Executive Summary

This project implements **5 design patterns** clearly identified with comments in the code:

1. **Singleton** — Single Axios instance
2. **Observer** — Redux store with react-redux
3. **Container/Presenter** — Separation of logic and view
4. **Custom Hook** — Reusable logic encapsulation
5. **Adapter** — snake_case ↔ camelCase conversion

Each pattern is documented in its corresponding file with explanatory comments.

---

## 1. Singleton Pattern

**File:** [`src/api/axiosClient.ts`](src/api/axiosClient.ts)

### Description

Creates a single Axios instance that is shared across the entire application. Interceptors are registered once and all HTTP calls use the same base configuration.

### Benefits

- ✅ Centralized configuration (baseURL, timeout, headers)
- ✅ Interceptors registered once
- ✅ Avoids multiple duplicate instances
- ✅ Easy to maintain and update

### Implementation

```typescript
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

// Interceptor to normalize errors
axiosClient.interceptors.response.use(
  response => response,
  error => {
    // ... error handling
  }
)

export default axiosClient
```

### Usage

```typescript
import axiosClient from './axiosClient'

// All calls use the same instance
const response = await axiosClient.get('/v1/suppliers')
```

---

## 2. Observer Pattern

**File:** [`src/app/store.ts`](src/app/store.ts)

### Description

Redux store acts as a **centralized observable subject**. Components subscribe using `useSelector` and automatically update when the state changes, without direct coupling between emitter and receiver.

### Benefits

- ✅ Predictable global state
- ✅ Decoupled components
- ✅ Automatic view updates
- ✅ Time-travel debugging with Redux DevTools

### Implementation

```typescript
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
 *   info      → welcome message and version
 *   suppliers → paginated list, complete CRUD
 * ---------------------------------------------------------------
 */
import { configureStore } from '@reduxjs/toolkit'
import infoReducer from '../features/info/infoSlice'
import suppliersReducer from '../features/suppliers/suppliersSlice'

export const store = configureStore({
  reducer: {
    info: infoReducer,
    suppliers: suppliersReducer,
  },
})
```

### Usage

```typescript
// Component subscribes to state
const { items, loading } = useAppSelector(state => state.suppliers)

// When state changes, component re-renders automatically
dispatch(fetchSuppliers({ page: 0, size: 10 }))
```

---

## 3. Container/Presenter Pattern

**Files:**
- **Container:** [`src/components/suppliers/SupplierTableContainer.tsx`](src/components/suppliers/SupplierTableContainer.tsx)
- **Presenter:** [`src/components/suppliers/SupplierTable.tsx`](src/components/suppliers/SupplierTable.tsx)

### Description

Separates **business logic** (Container/Smart Component) from **visual rendering** (Presenter/Dumb Component).

- **Container:** Handles Redux, local state, effects, callbacks
- **Presenter:** Receives props and renders UI, no business logic

### Benefits

- ✅ Separation of Concerns (SoC)
- ✅ Easily testable presenter
- ✅ Reusable presenter with different containers
- ✅ Cleaner and more maintainable code

### Implementation

**Container (SupplierTableContainer.tsx):**

```typescript
/**
 * DESIGN PATTERN: Container / Smart Component
 * ---------------------------------------------------------------
 * Orchestrates data from the useSuppliers custom hook (Redux),
 * handles local modal state (create and edit), row selection
 * for the detail panel, and delegates visual rendering to
 * the Presenter SupplierTable.
 * ---------------------------------------------------------------
 */
export default function SupplierTableContainer() {
  const {
    items,
    totalElements,
    loading,
    handleCreate,
    handleEdit,
    handleDelete,
    // ... more logic
  } = useSuppliers()

  const [modalOpen, setModalOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <>
      {/* Delegates rendering to Presenter */}
      <SupplierTable
        items={items}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onEdit={(item) => {/* logic */}}
        onDelete={handleDelete}
      />
      <SupplierFormModal /* ... */ />
    </>
  )
}
```

**Presenter (SupplierTable.tsx):**

```typescript
/**
 * DESIGN PATTERN: Presenter / Dumb Component with Virtual Scroll
 * ---------------------------------------------------------------
 * Uses react-window v2 List with rowComponent to render only
 * visible rows in the viewport. Ideal for large lists.
 * Has no state of its own or Redux access; receives everything via props.
 * ---------------------------------------------------------------
 */
interface SupplierTableProps {
  items: Supplier[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  onEdit: (supplier: Supplier) => void
  onDelete: (id: string) => void
}

function SupplierTable({ items, selectedId, onSelect, onEdit, onDelete }: SupplierTableProps) {
  return (
    <List
      height={600}
      itemCount={items.length}
      itemSize={ROW_HEIGHT}
      itemData={{ items, selectedId, onSelect, onEdit, onDelete }}
    >
      {SupplierRow}
    </List>
  )
}
```

---

## 4. Custom Hook Pattern

**File:** [`src/hooks/useSuppliers.ts`](src/hooks/useSuppliers.ts)

### Description

Encapsulates all supplier logic (Redux, effects, handlers) in a reusable hook. Components get ready-to-use data and functions without knowing Redux internally.

### Benefits

- ✅ Reusable logic across components
- ✅ Separation of concerns (logic vs UI)
- ✅ Simpler testing
- ✅ Cleaner component code

### Implementation

```typescript
/**
 * DESIGN PATTERN: Custom Hook Pattern
 * ---------------------------------------------------------------
 * Centralizes all supplier logic: paginated loading,
 * add, edit, and delete. Components receive ready data and
 * handlers without knowing Redux internally.
 * ---------------------------------------------------------------
 */
export function useSuppliers() {
  const dispatch = useAppDispatch()
  const { items, totalElements, page, size, search, loading, formError, deleteError } =
    useAppSelector(state => state.suppliers)

  // Load suppliers when page/size/search changes
  useEffect(() => {
    dispatch(fetchSuppliers({ page, size, search }))
  }, [dispatch, page, size, search])

  // Handlers
  const handleCreate = useCallback(async (data: SupplierRequest) => {
    await dispatch(addSupplier(data)).unwrap()
  }, [dispatch])

  const handleEdit = useCallback(async (id: string, data: SupplierRequest) => {
    await dispatch(editSupplier({ id, data })).unwrap()
  }, [dispatch])

  const handleDelete = useCallback(async (id: string) => {
    await dispatch(removeSupplier(id)).unwrap()
  }, [dispatch])

  const handleChangePage = useCallback((newPage: number) => {
    dispatch(setPage(newPage))
  }, [dispatch])

  const handleSearch = useCallback((searchText: string) => {
    dispatch(setSearch(searchText))
  }, [dispatch])

  return {
    items,
    totalElements,
    page,
    size,
    search,
    loading,
    formError,
    deleteError,
    handleCreate,
    handleEdit,
    handleDelete,
    handleChangePage,
    handleSearch,
    clearFormError: () => dispatch(clearFormError()),
    clearDeleteError: () => dispatch(clearDeleteError()),
  }
}
```

### Usage

```typescript
function SupplierTableContainer() {
  // Everything ready, without knowing Redux details
  const {
    items,
    loading,
    handleCreate,
    handleDelete,
  } = useSuppliers()

  return <SupplierTable items={items} /* ... */ />
}
```

---

## 5. Adapter Pattern

**File:** [`src/api/suppliersApi.ts`](src/api/suppliersApi.ts)

### Description

Adapts backend responses (snake_case) to the format expected by the frontend (camelCase) using mapper functions. Allows decoupling the frontend from backend implementation details.

### Benefits

- ✅ Frontend independent of backend format
- ✅ Easy migration if API changes
- ✅ Consistent conventions in each layer
- ✅ Centralized validation and transformation

### Implementation

```typescript
/**
 * DESIGN PATTERN: Adapter
 * ---------------------------------------------------------------
 * Adapts backend responses (snake_case) to the format expected
 * by the frontend (camelCase) using mapper functions:
 *   - mapSupplier(): converts snake_case → camelCase
 *   - toBackendRequest(): converts camelCase → snake_case
 * ---------------------------------------------------------------
 */

// Backend → Frontend: converts snake_case to camelCase
const mapSupplier = (s: any): Supplier => ({
  id:           s.id,
  name:         s.name,
  description:  s.description ?? '',
  address:      s.address ?? '',
  city:         s.city,
  postalCode:   s.postal_code ?? s.postalCode,           // Adapter
  country:      s.country,
  contactEmail: s.contact_email ?? s.contactEmail,       // Adapter
  contactPhone: s.contact_phone ?? s.contactPhone,       // Adapter
  active:       s.active ?? true,
  createdAt:    s.created_at ?? s.createdAt,
  updatedAt:    s.updated_at ?? s.updatedAt,
})

// Frontend → Backend: converts camelCase to snake_case
const toBackendRequest = (data: SupplierRequest) => ({
  name:          data.name,
  description:   data.description,
  address:       data.address,
  city:          data.city,
  postal_code:   data.postalCode,        // Adapter
  country:       data.country,
  contact_email: data.contactEmail,      // Adapter
  contact_phone: data.contactPhone,      // Adapter
  active:        data.active,
})

// Usage in API
export async function getSuppliers(page = 0, size = 10, search = ''): Promise<PageResponse<Supplier>> {
  if (USE_GRAPHQL) {
    return gqlGetSuppliers(page, size, search)
  }

  const { data } = await axiosClient.get(`/v1/suppliers`, {
    params: { page, size, search },
  })

  return {
    content: data.content.map(mapSupplier),  // Adapter in action
    totalElements: data.total_elements,
    totalPages: data.total_pages,
    currentPage: data.current_page,
    size: data.size,
  }
}
```

### Comparison

| Backend (snake_case) | Frontend (camelCase) |
|----------------------|----------------------|
| `postal_code` | `postalCode` |
| `contact_email` | `contactEmail` |
| `contact_phone` | `contactPhone` |
| `created_at` | `createdAt` |
| `updated_at` | `updatedAt` |

---

## Bonus: Virtual Scroll Pattern

**File:** [`src/components/suppliers/SupplierTable.tsx`](src/components/suppliers/SupplierTable.tsx)

### Description

Although not a traditional design pattern, **Virtual Scroll** is an optimization technique implemented with **react-window** that only renders visible rows in the viewport.

### Benefits

- ✅ Excellent performance with thousands of records
- ✅ Low memory usage (only visible rows in DOM)
- ✅ Smooth scrolling without lag
- ✅ Automatic scalability

### Implementation

```typescript
import { List } from 'react-window'

const ROW_HEIGHT = 60

function SupplierTable({ items, /* ... */ }: SupplierTableProps) {
  return (
    <List
      height={600}              // Container height
      itemCount={items.length}  // Total elements
      itemSize={ROW_HEIGHT}     // Height per row
      width="100%"
      itemData={{ items, selectedId, onSelect, onEdit, onDelete }}
    >
      {SupplierRow}             // Row component
    </List>
  )
}
```

### Result

- List of **1,000 suppliers:** Only 10-15 rows in DOM
- List of **10,000 suppliers:** Still 10-15 rows
- **60fps** scroll regardless of list size

---

## File Summary

| Pattern | File | Lines |
|---------|------|-------|
| **Singleton** | `src/api/axiosClient.ts` | Lines 1-10 |
| **Observer** | `src/app/store.ts` | Lines 1-18 |
| **Container** | `src/components/suppliers/SupplierTableContainer.tsx` | Lines 1-30 |
| **Presenter** | `src/components/suppliers/SupplierTable.tsx` | Lines 1-50 |
| **Custom Hook** | `src/hooks/useSuppliers.ts` | Lines 1-30 |
| **Adapter** | `src/api/suppliersApi.ts` | Lines 1-50 |

---

## Verification

To verify the implemented patterns:

```bash
# 1. Search for pattern comments
cd gapsi-test-frontend
grep -r "DESIGN PATTERN" src/

# Expected result:
# src/api/axiosClient.ts: * DESIGN PATTERN: Singleton
# src/app/store.ts: * DESIGN PATTERN: Observer
# src/components/suppliers/SupplierTableContainer.tsx: * DESIGN PATTERN: Container
# src/components/suppliers/SupplierTable.tsx: * DESIGN PATTERN: Presenter
# src/hooks/useSuppliers.ts: * DESIGN PATTERN: Custom Hook
# src/api/suppliersApi.ts: * DESIGN PATTERN: Adapter
```

---

## References

### Books
- "Design Patterns" — Gang of Four (GoF)
- "Patterns of Enterprise Application Architecture" — Martin Fowler
- "React Design Patterns and Best Practices" — Michele Bertoli

### Articles
- [React Patterns](https://reactpatterns.com/)
- [Redux - Flux Architecture](https://redux.js.org/understanding/thinking-in-redux/glossary#flux)
- [Container Component Pattern](https://www.patterns.dev/posts/presentational-container-pattern)

### Documentation
- [React Hooks](https://react.dev/reference/react)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Axios](https://axios-http.com/)
- [react-window](https://react-window.vercel.app/)

---

## Conclusion

This project demonstrates professional use of **5 well-established design patterns** in frontend development:

1. ✅ **Singleton** — Centralized HTTP client configuration
2. ✅ **Observer** — Reactive global state with Redux
3. ✅ **Container/Presenter** — Separation of logic and view
4. ✅ **Custom Hook** — Encapsulated reusable logic
5. ✅ **Adapter** — Frontend-backend decoupling

Additionally, it implements **Virtual Scroll** for performance optimization in large lists.

All patterns are **clearly documented** in the code with explanatory comments, facilitating project maintenance and understanding.

---

**© 2026 Oscar Gutiérrez — Gapsi e-Commerce Frontend**
