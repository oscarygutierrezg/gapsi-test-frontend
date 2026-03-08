# REST Services Documentation — Gapsi e-Commerce Backend

**Base URL:** `http://localhost:8080/gapsi-test-ecommerce`

**Version:** 1.0  
**Author:** Oscar Gutiérrez  
**Date:** March 8, 2026

---

## Table of Contents

1. [General Information](#general-information)
2. [Authentication and Headers](#authentication-and-headers)
3. [Endpoints](#endpoints)
   - [Application Version](#1-application-version)
   - [Current User](#2-current-user)
   - [List Suppliers](#3-list-suppliers)
   - [Get Supplier by ID](#4-get-supplier-by-id)
   - [Create Supplier](#5-create-supplier)
   - [Update Supplier](#6-update-supplier)
   - [Delete Supplier](#7-delete-supplier)
4. [Data Models](#data-models)
5. [HTTP Status Codes](#http-status-codes)
6. [Error Handling](#error-handling)
7. [Usage Examples with cURL](#usage-examples-with-curl)

---

## General Information

This document describes the REST services of the Gapsi e-Commerce backend, a supplier management system developed with Spring Boot 3.x and Java 21.

### Technologies

- **Framework:** Spring Boot 3.x
- **Database:** H2 (in-memory for development)
- **Response format:** JSON
- **Encoding:** UTF-8
- **Context Path:** `/gapsi-test-ecommerce`

### Access URLs

| Environment | Base URL |
|-------------|----------|
| Development | `http://localhost:8080/gapsi-test-ecommerce` |
| Docker | `http://localhost:8080/gapsi-test-ecommerce` |
| Production | *[Configure according to environment]* |

### Additional Services

| Service | URL |
|---------|-----|
| GraphQL | `http://localhost:8080/gapsi-test-ecommerce/graphql` |
| GraphiQL IDE | `http://localhost:8080/gapsi-test-ecommerce/graphiql` |
| Voyager (GraphQL Explorer) | `http://localhost:8080/gapsi-test-ecommerce/voyager` |
| H2 Console (dev) | `http://localhost:8080/gapsi-test-ecommerce/h2-console` |
| Health Check | `http://localhost:8080/gapsi-test-ecommerce/actuator/health` |

---

## Authentication and Headers

### Required Headers

```http
Content-Type: application/json
Accept: application/json
```

### Optional Headers

```http
X-Request-ID: [Unique UUID for traceability]
```

**Note:** The current version does not require authentication. For production, implementing Spring Security with JWT or OAuth2 is recommended.

---

## Endpoints

### 1. Application Version

Gets information about the current backend version.

**Endpoint:**
```
GET /v1/version
```

**Headers:**
```http
Accept: application/json
```

**Successful Response (200 OK):**
```json
{
  "version": "1.0.0",
  "name": "Gapsi Test Ecommerce",
  "description": "Backend API for supplier management"
}
```

**cURL Example:**
```bash
curl -X GET http://localhost:8080/gapsi-test-ecommerce/v1/version \
  -H "Accept: application/json"
```

---

### 2. Current User

Gets information about the current system user.

**Endpoint:**
```
GET /v1/users/current
```

**Headers:**
```http
Accept: application/json
```

**Successful Response (200 OK):**
```json
{
  "id": "1",
  "first_name": "Oscar",
  "last_name": "Gutiérrez",
  "email": "oscar.gutierrez@gapsi.com"
}
```

**Note:** In development returns mock data. In production should integrate with the authentication system.

**cURL Example:**
```bash
curl -X GET http://localhost:8080/gapsi-test-ecommerce/v1/users/current \
  -H "Accept: application/json"
```

---

### 3. List Suppliers

Gets a paginated list of suppliers with optional search.

**Endpoint:**
```
GET /v1/suppliers
```

**Query Parameters:**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `page` | integer | No | 0 | Page number (0-indexed) |
| `size` | integer | No | 10 | Page size (max: 100) |
| `search` | string | No | - | Search in name, description, city, country, email, phone |

**Headers:**
```http
Accept: application/json
```

**Successful Response (200 OK):**
```json
{
  "content": [
    {
      "id": "1",
      "name": "Example Supplier SA",
      "description": "Business Name of the Supplier",
      "address": "Av. Insurgentes Sur 1234",
      "city": "Mexico City",
      "postal_code": "03100",
      "country": "Mexico",
      "contact_email": "contact@supplier.com",
      "contact_phone": "+52 55 1234 5678",
      "active": true,
      "created_at": "2026-03-08T10:00:00",
      "updated_at": "2026-03-08T10:00:00"
    }
  ],
  "total_elements": 1,
  "total_pages": 1,
  "current_page": 0,
  "size": 10
}
```

**cURL Examples:**

```bash
# List all (page 0, 10 elements)
curl -X GET "http://localhost:8080/gapsi-test-ecommerce/v1/suppliers?page=0&size=10" \
  -H "Accept: application/json"

# Search by name or city
curl -X GET "http://localhost:8080/gapsi-test-ecommerce/v1/suppliers?search=Mexico" \
  -H "Accept: application/json"

# Pagination (page 2, 20 elements)
curl -X GET "http://localhost:8080/gapsi-test-ecommerce/v1/suppliers?page=2&size=20" \
  -H "Accept: application/json"
```

---

### 4. Get Supplier by ID

Gets details of a specific supplier.

**Endpoint:**
```
GET /v1/suppliers/{id}
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Unique supplier ID |

**Headers:**
```http
Accept: application/json
```

**Successful Response (200 OK):**
```json
{
  "id": "1",
  "name": "Example Supplier SA",
  "description": "Business Name of the Supplier",
  "address": "Av. Insurgentes Sur 1234",
  "city": "Mexico City",
  "postal_code": "03100",
  "country": "Mexico",
  "contact_email": "contact@supplier.com",
  "contact_phone": "+52 55 1234 5678",
  "active": true,
  "created_at": "2026-03-08T10:00:00",
  "updated_at": "2026-03-08T10:00:00"
}
```

**Errors:**

- **404 Not Found:** Supplier not found

**cURL Example:**
```bash
curl -X GET http://localhost:8080/gapsi-test-ecommerce/v1/suppliers/1 \
  -H "Accept: application/json"
```

---

### 5. Create Supplier

Creates a new supplier in the system.

**Endpoint:**
```
POST /v1/suppliers
```

**Headers:**
```http
Content-Type: application/json
Accept: application/json
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | **Yes** | Supplier name (unique) |
| `description` | string | **Yes** | Business name or description |
| `address` | string | **Yes** | Physical address |
| `city` | string | **Yes** | City |
| `postal_code` | string | **Yes** | Postal code |
| `country` | string | **Yes** | Country |
| `contact_email` | string | **Yes** | Contact email (valid format) |
| `contact_phone` | string | **Yes** | Contact phone |
| `active` | boolean | No | Active status (default: true) |

**Example Request:**
```json
{
  "name": "New Supplier SA",
  "description": "Technology Products Distributor",
  "address": "Main Street 456",
  "city": "Monterrey",
  "postal_code": "64000",
  "country": "Mexico",
  "contact_email": "sales@newsupplier.com",
  "contact_phone": "+52 81 8765 4321",
  "active": true
}
```

**Successful Response (201 Created):**
```json
{
  "id": "2",
  "name": "New Supplier SA",
  "description": "Technology Products Distributor",
  "address": "Main Street 456",
  "city": "Monterrey",
  "postal_code": "64000",
  "country": "Mexico",
  "contact_email": "sales@newsupplier.com",
  "contact_phone": "+52 81 8765 4321",
  "active": true,
  "created_at": "2026-03-08T11:30:00",
  "updated_at": "2026-03-08T11:30:00"
}
```

**Errors:**

- **400 Bad Request:** Invalid input data (missing required field, invalid email)
- **409 Conflict:** Supplier name already exists

**cURL Example:**
```bash
curl -X POST http://localhost:8080/gapsi-test-ecommerce/v1/suppliers \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "New Supplier SA",
    "description": "Technology Products Distributor",
    "address": "Main Street 456",
    "city": "Monterrey",
    "postal_code": "64000",
    "country": "Mexico",
    "contact_email": "sales@newsupplier.com",
    "contact_phone": "+52 81 8765 4321",
    "active": true
  }'
```

---

### 6. Update Supplier

Updates data of an existing supplier.

**Endpoint:**
```
PUT /v1/suppliers/{id}
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Unique ID of supplier to update |

**Headers:**
```http
Content-Type: application/json
Accept: application/json
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | **Yes** | Supplier name |
| `description` | string | **Yes** | Business name or description |
| `address` | string | **Yes** | Physical address |
| `city` | string | **Yes** | City |
| `postal_code` | string | **Yes** | Postal code |
| `country` | string | **Yes** | Country |
| `contact_email` | string | **Yes** | Contact email |
| `contact_phone` | string | **Yes** | Contact phone |
| `active` | boolean | No | Active status |

**Example Request:**
```json
{
  "name": "Updated Supplier SA",
  "description": "Technology and Electronics Products Distributor",
  "address": "Main Street 456 Suite 100",
  "city": "Monterrey",
  "postal_code": "64000",
  "country": "Mexico",
  "contact_email": "sales@updatedsupplier.com",
  "contact_phone": "+52 81 8765 4321",
  "active": true
}
```

**Successful Response (200 OK):**
```json
{
  "id": "2",
  "name": "Updated Supplier SA",
  "description": "Technology and Electronics Products Distributor",
  "address": "Main Street 456 Suite 100",
  "city": "Monterrey",
  "postal_code": "64000",
  "country": "Mexico",
  "contact_email": "sales@updatedsupplier.com",
  "contact_phone": "+52 81 8765 4321",
  "active": true,
  "created_at": "2026-03-08T11:30:00",
  "updated_at": "2026-03-08T14:00:00"
}
```

**Errors:**

- **400 Bad Request:** Invalid input data
- **404 Not Found:** Supplier not found
- **409 Conflict:** Supplier name already exists (if name was changed)

**cURL Example:**
```bash
curl -X PUT http://localhost:8080/gapsi-test-ecommerce/v1/suppliers/2 \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{
    "name": "Updated Supplier SA",
    "description": "Technology and Electronics Products Distributor",
    "address": "Main Street 456 Suite 100",
    "city": "Monterrey",
    "postal_code": "64000",
    "country": "Mexico",
    "contact_email": "sales@updatedsupplier.com",
    "contact_phone": "+52 81 8765 4321",
    "active": true
  }'
```

---

### 7. Delete Supplier

Deletes a supplier from the system (soft delete).

**Endpoint:**
```
DELETE /v1/suppliers/{id}
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Unique ID of supplier to delete |

**Headers:**
```http
Accept: application/json
```

**Successful Response (200 OK):**
```json
{
  "message": "Supplier deleted successfully",
  "id": "2"
}
```

**Errors:**

- **404 Not Found:** Supplier not found

**cURL Example:**
```bash
curl -X DELETE http://localhost:8080/gapsi-test-ecommerce/v1/suppliers/2 \
  -H "Accept: application/json"
```

**Note:** The system implements soft delete. The supplier remains in the database with a deletion flag but doesn't appear in normal queries.

---

## Data Models

### SupplierRequest (Input)

```json
{
  "name": "string",
  "description": "string",
  "address": "string",
  "city": "string",
  "postal_code": "string",
  "country": "string",
  "contact_email": "string (email format)",
  "contact_phone": "string",
  "active": "boolean (optional, default: true)"
}
```

### SupplierResponse (Output)

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "address": "string",
  "city": "string",
  "postal_code": "string",
  "country": "string",
  "contact_email": "string",
  "contact_phone": "string",
  "active": "boolean",
  "created_at": "string (ISO 8601 datetime)",
  "updated_at": "string (ISO 8601 datetime)"
}
```

### PageResponse

```json
{
  "content": "array of SupplierResponse",
  "total_elements": "integer (total elements across all pages)",
  "total_pages": "integer (total pages)",
  "current_page": "integer (current page, 0-indexed)",
  "size": "integer (page size)"
}
```

### ErrorResponse

```json
{
  "code": "integer (HTTP status code)",
  "message": "string (error message)",
  "errors": "array of string (error details)"
}
```

---

## HTTP Status Codes

| Code | Description | Usage |
|------|-------------|-------|
| **200 OK** | Successful operation | GET, PUT, DELETE |
| **201 Created** | Resource created successfully | POST |
| **400 Bad Request** | Invalid input data | POST, PUT with failed validation |
| **404 Not Found** | Resource not found | GET, PUT, DELETE with non-existent ID |
| **409 Conflict** | Conflict (duplicate name) | POST, PUT with existing name |
| **500 Internal Server Error** | Server error | Unexpected errors |

---

## Error Handling

### Error Response Format

All error responses follow the standard `ErrorResponse` format:

```json
{
  "code": 409,
  "message": "Conflict",
  "errors": [
    "name already exists in the database"
  ]
}
```

### Common Error Examples

#### 1. Duplicate Name (409 Conflict)

**Request:**
```bash
POST /v1/suppliers
{
  "name": "Supplier SA",  // Already exists
  "description": "...",
  ...
}
```

**Response:**
```json
{
  "code": 409,
  "message": "Conflict",
  "errors": [
    "name already exists in the database"
  ]
}
```

#### 2. Missing Required Field (400 Bad Request)

**Request:**
```bash
POST /v1/suppliers
{
  "name": "New Supplier",
  // Missing description, address, etc.
}
```

**Response:**
```json
{
  "code": 400,
  "message": "Validation failed",
  "errors": [
    "description is required",
    "address is required",
    "city is required"
  ]
}
```

#### 3. Invalid Email (400 Bad Request)

**Request:**
```bash
POST /v1/suppliers
{
  ...
  "contact_email": "invalid-email"
}
```

**Response:**
```json
{
  "code": 400,
  "message": "Validation failed",
  "errors": [
    "contact_email must be a valid email address"
  ]
}
```

#### 4. Supplier Not Found (404 Not Found)

**Request:**
```bash
GET /v1/suppliers/999
```

**Response:**
```json
{
  "code": 404,
  "message": "Not Found",
  "errors": [
    "Supplier with id 999 not found"
  ]
}
```

---

## Usage Examples with cURL

### Complete Flow: Create, List, Update, and Delete

```bash
# 1. Verify backend version
curl -X GET http://localhost:8080/gapsi-test-ecommerce/v1/version

# 2. Get current user
curl -X GET http://localhost:8080/gapsi-test-ecommerce/v1/users/current

# 3. Create a new supplier
curl -X POST http://localhost:8080/gapsi-test-ecommerce/v1/suppliers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Supplies SA",
    "description": "Technology Provider",
    "address": "Av. Tecnológico 100",
    "city": "Guadalajara",
    "postal_code": "44100",
    "country": "Mexico",
    "contact_email": "info@techsupplies.com",
    "contact_phone": "+52 33 1234 5678",
    "active": true
  }'

# 4. List all suppliers
curl -X GET "http://localhost:8080/gapsi-test-ecommerce/v1/suppliers?page=0&size=10"

# 5. Search suppliers by city
curl -X GET "http://localhost:8080/gapsi-test-ecommerce/v1/suppliers?search=Guadalajara"

# 6. Get a specific supplier
curl -X GET http://localhost:8080/gapsi-test-ecommerce/v1/suppliers/1

# 7. Update a supplier
curl -X PUT http://localhost:8080/gapsi-test-ecommerce/v1/suppliers/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Supplies SA",
    "description": "Leading Technology Provider",
    "address": "Av. Tecnológico 100 Floor 5",
    "city": "Guadalajara",
    "postal_code": "44100",
    "country": "Mexico",
    "contact_email": "sales@techsupplies.com",
    "contact_phone": "+52 33 1234 5678",
    "active": true
  }'

# 8. Delete a supplier
curl -X DELETE http://localhost:8080/gapsi-test-ecommerce/v1/suppliers/1

# 9. Verify backend status
curl -X GET http://localhost:8080/gapsi-test-ecommerce/actuator/health
```

### Testing with Postman

The project includes a Postman collection in:
```
gapsi-test-backend/postman/GAPSI-Test-Ecommerce.postman_collection.json
```

To import it:
1. Open Postman
2. File → Import
3. Select the JSON file
4. Configure the environment `GAPSI-Local.postman_environment.json`

---

## Additional Notes

### Naming Convention

- **Backend:** Uses **snake_case** for JSON fields (`postal_code`, `contact_email`, `contact_phone`)
- **Frontend:** Uses **camelCase** (`postalCode`, `contactEmail`, `contactPhone`)
- **Conversion:** The frontend implements automatic adapters for bidirectional mapping

### Pagination

- Page index is **0-based** (first page = 0)
- Maximum page size: **100 elements**
- Default: `page=0`, `size=10`

### Search

The `search` parameter performs **case-insensitive** search in the following fields:
- `name` (name)
- `description` (business name)
- `city` (city)
- `country` (country)
- `contact_email` (email)
- `contact_phone` (phone)

### Performance

- **Cache:** The backend uses Redis to cache frequent responses
- **Virtual Scroll:** The frontend implements react-window for large lists
- **Lazy Loading:** Data is loaded on demand via pagination

### Security

**Production Recommendations:**

1. **Authentication:** Implement Spring Security with JWT
2. **HTTPS:** Use SSL/TLS certificates
3. **Rate Limiting:** Limit requests per IP/user
4. **Validation:** Sanitize all inputs
5. **CORS:** Configure specific allowed origins
6. **Secrets:** Use environment variables for passwords
7. **Logs:** Implement operation auditing

---

## Support and Contact

To report issues or request new features:

- **Frontend Repository:** [gapsi-test-frontend](../gapsi-test-frontend)
- **Backend Repository:** [gapsi-test-backend](../gapsi-test-backend)
- **Docker Compose:** [gapsi-test-docker-compose](../gapsi-test-docker-compose)

**Author:** Oscar Gutiérrez  
**Email:** oscar.gutierrez@gapsi.com  
**Date:** March 2026

---

## Changelog

### Version 1.0.0 (March 8, 2026)
- ✅ Initial REST API implementation
- ✅ Complete CRUD for suppliers
- ✅ Pagination and search
- ✅ Standardized error handling
- ✅ Complete documentation
- ✅ Postman collection included
- ✅ H2 in-memory database (dev)
- ✅ GraphQL as REST alternative
- ✅ Health checks and actuator endpoints
- ✅ Docker support with docker-compose
- ✅ Redis cache integration

---

**© 2026 Gapsi e-Commerce. All rights reserved.**
