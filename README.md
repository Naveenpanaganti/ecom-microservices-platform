# 🛍️ E-Commerce Microservices Platform

A production-quality full-stack e-commerce platform built with Spring Boot microservices and Next.js.

---

## 🏗️ Architecture

```
Browser
  │
  ▼
Next.js Frontend (port 3000) ← BFF Pattern
  │  /api/proxy/* → forwards to gateway
  ▼
Spring Cloud Gateway (port 9000) ← JWT validation + RBAC
  │
  ├── Product Service (port 8080)
  └── Order Service  (port 8081)
        │
        ▼
   PostgreSQL (2 instances: 5433, 5434)

Authentication:
  User → Keycloak (port 8180) → JWT → Gateway → Services
  Next.js → NextAuth → Keycloak OAuth2
```

---

## 🚀 Quick Start

### Step 1 – Start Infrastructure (Docker)

```bash
# From project root
docker compose up -d
```

This starts:
- PostgreSQL for Product Service → port **5433**
- PostgreSQL for Order Service → port **5434**
- Keycloak → port **8180**

### Step 2 – Configure Keycloak

1. Open http://localhost:8180 → Admin Console (admin / admin)
2. Create realm: `spring-boot-microservices-realm`
3. Create client: `frontend-client` (type: OpenID Connect, Standard Flow)
   - Valid redirect URIs: `http://localhost:3000/*`
   - Copy client secret → update `.env.local`
4. Create roles: `merchant`, `app_admin`, `app_user`
5. Create test users and assign roles

### Step 3 – Start Backend Services

```bash
# Discovery Server (start first)
cd discovery-server/discovery-server
./mvnw spring-boot:run

# API Gateway
cd api-gateway/api-gateway
./mvnw spring-boot:run

# Product Service
cd product-service
./mvnw spring-boot:run

# Order Service
cd order-service/order-service
./mvnw spring-boot:run
```

### Step 4 – Start Frontend

```bash
cd frontend-ui
npm install
npm run dev
```

Open http://localhost:3000

---

## 🗂️ Project Structure

```
├── api-gateway/          Spring Cloud Gateway + JWT + CORS
├── discovery-server/     Eureka service registry
├── product-service/      Product CRUD + validation + pagination
├── order-service/        Order management + JWT user extraction
├── frontend-ui/          Next.js 16 App Router
│   ├── app/
│   │   ├── page.tsx          Landing page
│   │   ├── products/         Product listing + details
│   │   ├── cart/             Shopping cart
│   │   ├── checkout/         Checkout with form validation
│   │   ├── orders/           Order history
│   │   ├── profile/          User profile
│   │   ├── admin/            Admin dashboard
│   │   ├── login/            Keycloak SSO
│   │   └── api/proxy/        BFF proxy (forwards to gateway)
│   ├── components/           Reusable UI components
│   ├── lib/
│   │   ├── api-client.ts     Axios client with interceptors
│   │   ├── hooks/            TanStack Query hooks
│   │   └── services/         API service layer
│   └── .env.local            Environment variables
├── docker-compose.yml    PostgreSQL + Keycloak
└── REQUIREMENTS.md       Full requirements document
```

---

## 🔐 Roles & Access

| Role | Permissions |
|------|------------|
| `merchant` / `app_admin` | Create/Edit/Delete products, View all orders, Update order status, Admin dashboard |
| `app_user` / any authenticated | Browse products, Place orders, View own orders, Profile |
| Public (unauthenticated) | Browse & view products |

---

## 🔌 API Endpoints

### Product Service (via Gateway)
```
GET    /api/product          → All products (public)
GET    /api/product/{id}     → Product by ID (public)
POST   /api/product          → Create product (admin)
PUT    /api/product/{id}     → Update product (admin)
DELETE /api/product/{id}     → Delete product (admin)
```

### Order Service (via Gateway)
```
POST   /api/order            → Place order (authenticated)
GET    /api/order/my-orders  → My orders (authenticated)
GET    /api/order/{id}       → Order details (authenticated)
GET    /api/order/all        → All orders (admin)
PUT    /api/order/{id}/status → Update status (admin)
```

---

## 🎨 UI Features

- ✅ Responsive design (mobile-first)
- ✅ Framer Motion animations on every page
- ✅ Loading skeletons for async states
- ✅ Toast notifications (Sonner)
- ✅ TanStack Query caching + optimistic updates
- ✅ React Hook Form + Zod validation on checkout
- ✅ RBAC: admin-only UI elements hidden from regular users
- ✅ Persistent cart with Zustand + localStorage
- ✅ Search + filter + sort on products page
- ✅ Admin dashboard with product/order management
- ✅ 404 and Unauthorized error pages
- ✅ Dark mode support (follows system)

---

## 🐛 Bug Fixes Applied

1. **Cart page crash** – Removed duplicate `cart` destructuring
2. **Security disabled** – Enabled full RBAC on API Gateway
3. **JWT roles not extracted** – Added `JwtRoleConverter` for Keycloak realm/client roles
4. **Proxy body not forwarded** – Fixed proxy route to forward request body on POST/PUT
5. **Product IDs** – Changed routing from name-based to ID-based (`/products/[id]`)
6. **Order type mismatch** – `id` is `number`, fixed `.slice()` call
7. **Illegal Next.js route** – Removed nested `[...nextauth]/proxy/[...slug]` folder
8. **Token relay** – Added `TokenRelay=` filter to Gateway routes
9. **Missing validation** – Added Zod + React Hook Form on checkout
10. **Missing API docs** – Consistent Swagger-ready DTOs on both services

---

## 🛠️ Tech Stack

**Backend**: Java 21 · Spring Boot 3.x · Spring Cloud Gateway · Eureka · PostgreSQL · Keycloak · Resilience4j · Lombok

**Frontend**: Next.js 16 · TypeScript · React 19 · Tailwind CSS 4 · shadcn/ui · TanStack Query v5 · Axios · Zustand · React Hook Form · Zod · Framer Motion · Sonner
