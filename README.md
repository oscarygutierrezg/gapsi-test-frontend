# Gapsi e-Commerce — Suppliers Management System (Frontend)

Supplier management system built with React 19 + TypeScript + Redux Toolkit

---

## ✅ Exam Requirements Implemented

| # | Requirement | Weight | Status | Evidence |
|---|-------------|--------|--------|-----------|
| 1 | **Virtual Scroll** in suppliers list | 3 | ✅ Complete | [SupplierTable.tsx](src/components/suppliers/SupplierTable.tsx) with react-window |
| 2 | **Minimum 2 Design Patterns** with comments | 3 | ✅ Complete | **5 patterns** documented (See [DESIGN-PATTERNS.md](DESIGN-PATTERNS.md)) |
| 3 | **REST Services Documentation** | 3 | ✅ Complete | [REST-API-DOCUMENTATION.md](REST-API-DOCUMENTATION.md) with 7 documented endpoints |

### Implemented Patterns (5 total)

1. ✅ **Singleton** — [axiosClient.ts](src/api/axiosClient.ts)
2. ✅ **Observer** — [store.ts](src/app/store.ts)
3. ✅ **Container/Presenter** — [SupplierTableContainer.tsx](src/components/suppliers/SupplierTableContainer.tsx) + [SupplierTable.tsx](src/components/suppliers/SupplierTable.tsx)
4. ✅ **Custom Hook** — [useSuppliers.ts](src/hooks/useSuppliers.ts)
5. ✅ **Adapter** — [suppliersApi.ts](src/api/suppliersApi.ts)

---

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19.2, TypeScript 5.9, Vite 7.3 |
| Global State | Redux Toolkit 2.11 + React-Redux 9.2 |
| UI | Material-UI v7.3.9, MUI Icons Material |
| HTTP | Axios 1.13 |
| GraphQL | graphql-request 7.4 |
| Virtual Scroll | react-window 2.2 + react-virtualized-auto-sizer |
| Routing | React Router v7.13 |
| Containerization | Docker + Nginx (stable-alpine) |

---

## Prerequisites

### For local development
- Node.js 18 or higher
- npm 9 or higher
- Java backend running at `http://localhost:8080` (see endpoints section)

### For Docker
- Docker 20.10 or higher
- Docker Compose 3.8 or higher (optional, see [gapsi-test-docker-compose](../gapsi-test-docker-compose))

---

## Installation and Startup

### Option 1: Local Development

```bash
# 1. Clone the repository
git clone <repo-url>

# 2. Enter the directory
cd gapsi-test-frontend

# 3. Install dependencies
npm install

# 4. Start in development mode
npm run dev
```

Application available at: **http://localhost:5173**

### Option 2: Docker (Production)

```bash
# 1. Build the application
npm run build

# 2. Build Docker image
docker build -t oscarygutierrezg/gapsi-test-frontend:latest .

# 3. Run container
docker run -d -p 8081:80 --name gapsi-frontend oscarygutierrezg/gapsi-test-frontend:latest
```

Application available at: **http://localhost:8081**

**Note:** To run the complete stack (Frontend + Backend + Redis), see the [gapsi-test-docker-compose](../gapsi-test-docker-compose) repository

---

## Environment Variables (`.env`)

| Variable | Value | Description |
|----------|-------|-------------|
| `VITE_API_BASE_URL` | `http://localhost:8080` | Java backend base URL |
| `VITE_USE_GRAPHQL` | `false` / `true` | `false` = REST, `true` = GraphQL |

### REST Mode (default)
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_USE_GRAPHQL=false
```

### GraphQL Mode
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_USE_GRAPHQL=true
```

**Note:** In Docker, Nginx proxies `/api/*` to the backend, so no additional environment variables are required.

---

## Available Scripts

```bash
npm run dev      # Development server with HMR (http://localhost:5173)
npm run build    # Production build (generates /dist)
npm run preview  # Preview build locally
npm run lint     # Run ESLint
```

---

## Project Structure

```
gapsi-test-frontend/
├── public/
│   └── icons/                 # Application icons
├── src/
│   ├── api/
│   │   ├── axiosClient.ts     # Singleton Axios — baseURL + error interceptor
│   │   ├── suppliersApi.ts    # HTTP functions: getInfo, getSuppliers, create, update, delete
│   │   └── graphqlClient.ts   # GraphQL client with backend queries and mutations
│   ├── app/
│   │   └── store.ts           # Centralized Redux store
│   ├── components/
│   │   ├── common/
│   │   │   ├── AppHeader.tsx  # Header with Gapsi logo (click navigates to home)
│   │   │   └── ErrorAlert.tsx # Collapsible error alert
│   │   ├── welcome/
│   │   │   └── WelcomeCard.tsx       # Presenter: welcome card
│   │   └── suppliers/
│   │       ├── SupplierTable.tsx         # Presenter: table with virtual scroll
│   │       ├── SupplierTableContainer.tsx # Container: logic + modal + pagination + search
│   │       └── SupplierFormModal.tsx     # Modal with form (create/update)
│   ├── features/
│   │   ├── info/
│   │   │   └── infoSlice.ts          # Redux slice for /v1/version + /v1/users/current
│   │   └── suppliers/
│   │       └── suppliersSlice.ts     # Redux slice: CRUD + pagination + search + error handling
│   ├── hooks/
│   │   ├── useAppDispatch.ts  # Typed Redux hooks (useAppDispatch, useAppSelector)
│   │   ├── useAppInfo.ts      # Custom hook: welcome data and version
│   │   └── useSuppliers.ts    # Custom hook: CRUD for suppliers
│   ├── pages/
│   │   ├── WelcomePage.tsx    # Container: welcome screen
│   │   └── SuppliersPage.tsx  # Container: list screen
│   ├── router/
│   │   └── AppRouter.tsx      # Routes: / → Welcome, /suppliers → List
│   ├── styles/
│   │   └── theme.ts           # Custom MUI theme (Gapsi palette)
│   └── types/
│       └── index.ts           # TypeScript interfaces: Supplier, PageResponse, AppInfo…
├── Dockerfile                 # Docker image with Nginx
├── nginx.conf                 # Nginx configuration (proxy /api → backend)
├── index.html                 # HTML entry point
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies and scripts
```

---

## Features

### Welcome Page (`/`)
- Company logo (http://grupoasesores.com.mx/img/logo.png)
- Candidate photo
- Welcome text consumed from `GET /v1/users/current`
- Application version consumed from `GET /v1/version`
- "Continue" button navigates to `/suppliers`

### Suppliers List (`/suppliers`)
- **Header with Gapsi logo** (click navigates to `/`)
- **Real-time supplier counter**
- **Real-time search** (TextField with search icon)
  - Filters by name, business name, city, country, email, phone
  - Integrates with backend's `search` parameter
- **Table with virtual scroll** (react-window) — only renders visible rows
- **Pagination** with MUI's `TablePagination`
- **"Add Element" Button** → opens modal with form
- **"Edit" Button** per row → opens prefilled modal with supplier data
- **"Delete" Button** per row with Snackbar confirmation
- **Error handling**: duplicate (409), validation (400), deletion failed

### Supplier Form (Modal)

| Field | Type | Validation | Backend Field |
|-------|------|------------|---------------|
| Name | text | Required | `name` |
| Business Name | text | Required | `description` |
| Address | text | Required | `address` |
| City | text | Required | `city` |
| Postal Code | text | Required | `postal_code` |
| Country | text | Required | `country` |
| Email | email | Required | `contact_email` |
| Phone | text | Required | `contact_phone` |
| Active | checkbox | Boolean | `active` |

**Data conversion:**
- Frontend uses **camelCase**: `postalCode`, `contactEmail`, `contactPhone`
- Backend uses **snake_case**: `postal_code`, `contact_email`, `contact_phone`
- The `toBackendRequest` and `mapSupplier` converters perform automatic mapping

---

## Implemented Design Patterns

| Pattern | File | Description |
|---------|------|-------------|
| **Singleton** | `src/api/axiosClient.ts` | Single shared Axios instance with interceptors registered once |
| **Observer** | `src/app/store.ts` | Redux store as subject; components subscribed via `useSelector` automatically react to changes |
| **Container / Presenter** | `SupplierTableContainer` + `SupplierTable` | Separates business logic (Container) from pure rendering (Presenter) |
| **Custom Hook** | `src/hooks/useSuppliers.ts`, `src/hooks/useAppInfo.ts` | Encapsulates reusable stateful logic; components consume a clean API without knowing Redux |
| **Adapter** | `suppliersApi.ts` (converters) | `toBackendRequest` / `mapSupplier` adapt between camelCase (frontend) and snake_case (backend) |

---

## Docker

### Dockerfile
The application uses **nginx:stable-alpine** to serve the production build:

```dockerfile
FROM nginx:stable-alpine
COPY dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Nginx Configuration
Configuration for SPA routing and backend proxy:

```nginx
server {
    listen 80;
    server_name localhost;
    
    # Serve static files
    location / {
        root /usr/share/nginx/html;
        try_files $uri $uri/ /index.html;
    }
    
    # Proxy to backend
    location /api/ {
        proxy_pass http://gapsi-backend:8080/gapsi-test-ecommerce/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Image Build

```bash
# 1. Install dependencies and build
npm install
npm run build

# 2. Build Docker image
docker build -t oscarygutierrezg/gapsi-test-frontend:latest .

# 3. Push to Docker Hub (optional)
docker push oscarygutierrezg/gapsi-test-frontend:latest
```

### Standalone Execution

```bash
# Run container (exposes port 8081 externally)
docker run -d -p 8081:80 --name gapsi-frontend oscarygutierrezg/gapsi-test-frontend:latest

# View logs
docker logs -f gapsi-frontend

# Stop and remove
docker stop gapsi-frontend
docker rm gapsi-frontend
```

---

## Backend Endpoints

Base URL: `http://localhost:8080/gapsi-test-ecommerce`

### REST

| Method | Route | Description | Successful Response |
|--------|-------|-------------|---------------------|
| GET | `/v1/version` | Application version | `{ version, name, description }` |
| GET | `/v1/users/current` | Current user | `{ id, first_name, last_name, email }` |
| GET | `/v1/suppliers?page=0&size=10&search=` | Paginated list with optional search | `{ content[], total_elements, total_pages }` |
| POST | `/v1/suppliers` | Create supplier | `SupplierResponse` — 409 if duplicate name |
| PUT | `/v1/suppliers/{id}` | Update supplier | `SupplierResponse` — 404 if not found |
| DELETE | `/v1/suppliers/{id}` | Delete supplier (soft delete) | 200 OK |

**Search parameters:**
- `search` (optional): Filters by name, business name, city, country, email, phone

### GraphQL (`/graphql`)

**Queries**
```graphql
version                            # { version, name, description }
currentUser                        # { id, firstName, lastName, email }
suppliers(page, size, search)      # { content[], totalElements, totalPages }
supplier(id)                       # Supplier
```

**Mutations**
```graphql
createSupplier(input: SupplierInput!)        # Supplier
updateSupplier(id: ID!, input: SupplierInput!)  # Supplier
deleteSupplier(id: ID!)                      # Boolean
```

### Supplier Format (snake_case in backend)

```json
{
  "id": 1,
  "name": "Supplier SA",
  "description": "Business Name of the Supplier",
  "address": "Main Street 123",
  "city": "Mexico City",
  "postal_code": "01234",
  "country": "Mexico",
  "contact_email": "contact@supplier.com",
  "contact_phone": "+52 55 1234 5678",
  "active": true,
  "created_at": "2026-03-08T10:00:00",
  "updated_at": "2026-03-08T10:00:00"
}
```

### Backend Error Format
```json
{
  "code": 409,
  "message": "Conflict",
  "errors": ["name already exists in the database"]
}
```

---

## Docker Compose Integration

To run the complete stack (Frontend + Backend + Redis), check the repository:
- **[gapsi-test-docker-compose](../gapsi-test-docker-compose)**

Architecture:
```
┌─────────────────┐
│  gapsi-frontend │  :8081 (external) → :80 (internal)
│   nginx:alpine  │
└────────┬────────┘
         │ proxy /api → http://gapsi-backend:8080
         ↓
┌─────────────────┐       ┌─────────────────┐
│  gapsi-backend  │◄──────┤  gapsi-redis    │
│  Spring Boot    │  :8080│  Redis 7-alpine │  :6379
└─────────────────┘       └─────────────────┘
```

**Available URLs:**
- Frontend: http://localhost:8081
- Backend REST: http://localhost:8080/gapsi-test-ecommerce/api/v1/suppliers
- Backend GraphQL: http://localhost:8080/gapsi-test-ecommerce/graphql
- GraphiQL IDE: http://localhost:8080/gapsi-test-ecommerce/graphiql
- H2 Console (dev): http://localhost:8080/gapsi-test-ecommerce/h2-console
- Backend Health: http://localhost:8080/gapsi-test-ecommerce/actuator/health

---

## Featured Technologies

### Redux Toolkit
- **Slices**: `infoSlice`, `suppliersSlice`
- **Thunks**: `fetchSuppliers`, `createSupplier`, `updateSupplier`, `deleteSupplier`
- **Synchronized state**: real-time search with `setSearch`

### Material-UI v7
- **Components**: Button, TextField, Table, Dialog, Snackbar, CircularProgress
- **Custom Theme**: Gapsi color palette
- **Icons**: @mui/icons-material (SearchIcon, AddIcon, EditIcon, DeleteIcon)

### React Window
- **Virtual Scroll**: Only renders visible rows (efficiency for large lists)
- **AutoSizer**: Automatically adjusts container size

### TypeScript
- **Type safety**: All typed interfaces (Supplier, PageResponse, AppInfo)
- **Type guards**: Compile-time validation

---

## Development Notes

### Attribute Conversion
- **Frontend**: camelCase (`postalCode`, `contactEmail`, `contactPhone`)
- **Backend**: snake_case (`postal_code`, `contact_email`, `contact_phone`)
- **Converters**:
  - `toBackendRequest(supplier)`: converts frontend → backend
  - `mapSupplier(backendSupplier)`: converts backend → frontend

### MUI v7 Compatibility
- Some Grid components have type issues with TypeScript 5.9
- Solution: `@ts-expect-error` comments on Grid items (doesn't affect functionality)

### Health Checks
- The backend can take up to **90 seconds** to be ready
- Use `/actuator/health` to verify availability

---

## Troubleshooting

### Error: Cannot connect to backend
```bash
# Verify backend is running
curl http://localhost:8080/gapsi-test-ecommerce/actuator/health

# If using Docker, verify network
docker network inspect gapsi-network
```

### Error: CORS blocked
```bash
# Verify CORS_ALLOWED_ORIGINS variable in backend
echo $CORS_ALLOWED_ORIGINS
# Should include: http://localhost:8081,http://gapsi-frontend
```

### Build fails with TypeScript errors
```bash
# Clean node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Nginx cannot find backend in Docker
```bash
# Verify both containers are on the same network
docker inspect gapsi-frontend | grep NetworkMode
docker inspect gapsi-backend | grep NetworkMode

# Both should show: gapsi-network
```

---

## Additional Documentation

This project includes complete documentation in separate files:

### 📄 [REST-API-DOCUMENTATION.md](REST-API-DOCUMENTATION.md)
Comprehensive documentation of backend REST services:
- **7 endpoints** with request/response examples
- Complete data models (SupplierRequest, SupplierResponse, PageResponse)
- **HTTP status codes** and error handling
- **cURL examples** for each endpoint
- Complete usage flow (create, list, update, delete)
- Pagination, search, and optional parameters

### 📐 [DESIGN-PATTERNS.md](DESIGN-PATTERNS.md)
Documentation of the **5 implemented design patterns**:
1. **Singleton** — Single Axios instance (axiosClient.ts)
2. **Observer** — Redux store with react-redux (store.ts)
3. **Container/Presenter** — Logic/view separation (SupplierTableContainer + SupplierTable)
4. **Custom Hook** — Reusable logic (useSuppliers.ts)
5. **Adapter** — snake_case ↔ camelCase conversion (suppliersApi.ts)

**Bonus:** Virtual Scroll with react-window for performance

Each pattern includes:
- Detailed description
- Benefits and use cases
- Complete code examples
- References to specific files and lines

---

## License

This project was developed as a practical exam for Gapsi.

---

## Author

*Oscar Gutiérrez*

For more information, see:
- [Backend Repository](../gapsi-test-backend)
- [Docker Compose Repository](../gapsi-test-docker-compose)

## PWA

The application is configured as a Progressive Web App:
- **Service Worker** automatically generated by `vite-plugin-pwa` with `NetworkFirst` strategy for API calls
- **manifest.webmanifest** with name, icons, and `standalone` mode
- To test in Chrome: DevTools → Application → Service Workers / Manifest
