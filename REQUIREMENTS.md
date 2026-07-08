# E-Commerce Microservices Platform - Requirements Document

## 1. PROJECT OVERVIEW

### 1.1 Purpose
Build a production-quality, enterprise-grade e-commerce platform with:
- **Backend**: Spring Boot 3.x microservices with Keycloak authentication
- **Frontend**: Next.js 16 App Router with modern UI/UX
- **Goal**: Create a portfolio-ready, interview-showcase project

### 1.2 Current State Analysis

#### ✅ **Existing Infrastructure**
- Discovery Server (Eureka) - Port 8761
- API Gateway (Spring Cloud Gateway) - Port 9000
- Product Service - Port 8080 with PostgreSQL (5433)
- Order Service - Port 8081 with PostgreSQL (5434)
- Keycloak SSO - Port 8180
- Frontend UI (Next.js 16) - Port 3000

#### ⚠️ **Critical Issues to Fix**
1. **Security Disabled** - Gateway has `permitAll()` instead of RBAC
2. **No JWT Propagation** - Services don't validate tokens
3. **Missing CRUD Operations** - No UPDATE/DELETE endpoints
4. **No Validation** - DTOs lack validation annotations
5. **No Exception Handling** - No global error handlers
6. **No API Documentation** - Swagger/OpenAPI missing
7. **Incomplete Frontend** - Basic pages without proper error handling
8. **No BFF Pattern** - Inconsistent API calls
9. **Missing Admin Features** - Basic merchant page only

---

## 2. FUNCTIONAL REQUIREMENTS

### 2.1 Backend Microservices

#### 2.1.1 API Gateway Security
- **REQ-BE-001**: Implement role-based access control (RBAC)
  - Admin role: `app_admin` or `merchant`
  - User role: `app_user` or `customer`
- **REQ-BE-002**: Enable JWT validation with Keycloak
- **REQ-BE-003**: Configure CORS for frontend (localhost:3000)
- **REQ-BE-004**: Implement token relay to downstream services

#### 2.1.2 Product Service
- **REQ-BE-005**: Add product image URL field
- **REQ-BE-006**: Add product category field
- **REQ-BE-007**: Add stock quantity field
- **REQ-BE-008**: Implement UPDATE product endpoint (Admin only)
- **REQ-BE-009**: Implement DELETE product endpoint (Admin only)
- **REQ-BE-010**: Implement GET product by ID endpoint
- **REQ-BE-011**: Add validation annotations (@NotNull, @Min, etc.)
- **REQ-BE-012**: Implement global exception handler
- **REQ-BE-013**: Add Swagger/OpenAPI documentation
- **REQ-BE-014**: Configure JWT security with @PreAuthorize
- **REQ-BE-015**: Add pagination support for GET all products
- **REQ-BE-016**: Add search/filter capabilities

#### 2.1.3 Order Service
- **REQ-BE-017**: Add customer name, email, phone fields
- **REQ-BE-018**: Add shipping address field
- **REQ-BE-019**: Add order status enum (PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED)
- **REQ-BE-020**: Add order date/timestamp
- **REQ-BE-021**: Implement GET orders by user ID endpoint
- **REQ-BE-022**: Implement GET order by ID endpoint
- **REQ-BE-023**: Implement UPDATE order status endpoint (Admin only)
- **REQ-BE-024**: Add validation annotations
- **REQ-BE-025**: Implement global exception handler
- **REQ-BE-026**: Add Swagger/OpenAPI documentation
- **REQ-BE-027**: Configure JWT security with @PreAuthorize
- **REQ-BE-028**: Extract user ID from JWT token
- **REQ-BE-029**: Implement order history pagination

#### 2.1.4 Docker & DevOps
- **REQ-BE-030**: Create docker-compose.yml for all services
- **REQ-BE-031**: Include PostgreSQL containers (2 instances)
- **REQ-BE-032**: Include Keycloak container
- **REQ-BE-033**: Configure environment variables
- **REQ-BE-034**: Add health check endpoints
- **REQ-BE-035**: Create startup script

### 2.2 Frontend Application

#### 2.2.1 Core Infrastructure
- **REQ-FE-001**: Configure TanStack Query with React Query DevTools
- **REQ-FE-002**: Create centralized API client with Axios
- **REQ-FE-003**: Implement automatic token injection
- **REQ-FE-004**: Add request/response interceptors
- **REQ-FE-005**: Implement retry logic for failed requests
- **REQ-FE-006**: Create reusable query hooks (useProducts, useOrders, etc.)

#### 2.2.2 Authentication & Authorization
- **REQ-FE-007**: Implement NextAuth middleware for protected routes
- **REQ-FE-008**: Create protected route wrapper component
- **REQ-FE-009**: Implement role-based UI rendering
- **REQ-FE-010**: Add token refresh mechanism
- **REQ-FE-011**: Handle 401/403 errors gracefully
- **REQ-FE-012**: Implement automatic redirect on token expiry

#### 2.2.3 Pages & Features

##### Landing Page
- **REQ-FE-013**: Hero carousel with auto-play
- **REQ-FE-014**: Feature highlights section
- **REQ-FE-015**: Product sliders (Trending, New Arrivals)
- **REQ-FE-016**: Newsletter subscription form
- **REQ-FE-017**: Testimonials section
- **REQ-FE-018**: Business CTA section

##### Products Page
- **REQ-FE-019**: Grid layout with responsive columns
- **REQ-FE-020**: Product cards with hover effects
- **REQ-FE-021**: Add to cart functionality
- **REQ-FE-022**: Search bar with debounced input
- **REQ-FE-023**: Category filters
- **REQ-FE-024**: Price range filter
- **REQ-FE-025**: Sort options (Price, Name, Date)
- **REQ-FE-026**: Pagination controls
- **REQ-FE-027**: Loading skeletons
- **REQ-FE-028**: Empty state when no products

##### Product Details Page
- **REQ-FE-029**: Product image gallery
- **REQ-FE-030**: Product information display
- **REQ-FE-031**: Add to cart button
- **REQ-FE-032**: Buy now button (add to cart + redirect to checkout)
- **REQ-FE-033**: Related products section
- **REQ-FE-034**: Breadcrumb navigation
- **REQ-FE-035**: Social share buttons

##### Cart Page
- **REQ-FE-036**: List all cart items
- **REQ-FE-037**: Quantity increment/decrement controls
- **REQ-FE-038**: Remove item button
- **REQ-FE-039**: Subtotal calculation
- **REQ-FE-040**: Apply coupon code functionality
- **REQ-FE-041**: Proceed to checkout button
- **REQ-FE-042**: Continue shopping link
- **REQ-FE-043**: Empty cart state

##### Checkout Page
- **REQ-FE-044**: Shipping information form with validation
- **REQ-FE-045**: Payment method selection (Online/COD)
- **REQ-FE-046**: Order summary sidebar
- **REQ-FE-047**: Apply discount code
- **REQ-FE-048**: Shipping cost calculation
- **REQ-FE-049**: Place order button
- **REQ-FE-050**: Order confirmation modal
- **REQ-FE-051**: Redirect to orders page on success

##### Orders Page
- **REQ-FE-052**: List user's orders with pagination
- **REQ-FE-053**: Order status badges
- **REQ-FE-054**: Order details expand/collapse
- **REQ-FE-055**: Track order button
- **REQ-FE-056**: Cancel order button (if pending)
- **REQ-FE-057**: Download invoice button
- **REQ-FE-058**: Filter orders by status
- **REQ-FE-059**: Empty state when no orders

##### Profile Page
- **REQ-FE-060**: Display user information
- **REQ-FE-061**: Show assigned roles
- **REQ-FE-062**: Edit profile button (placeholder)
- **REQ-FE-063**: Change password button (Keycloak redirect)
- **REQ-FE-064**: Sign out button
- **REQ-FE-065**: Navigation to orders

##### Admin Dashboard
- **REQ-FE-066**: Statistics cards (Total Products, Orders, Revenue, Users)
- **REQ-FE-067**: Recent orders table
- **REQ-FE-068**: Low stock products alert
- **REQ-FE-069**: Charts (Sales trend, Category distribution)
- **REQ-FE-070**: Quick actions (Add Product, View Orders)

##### Admin Product Management
- **REQ-FE-071**: Product list with search/filter
- **REQ-FE-072**: Add new product form with validation
- **REQ-FE-073**: Edit product modal
- **REQ-FE-074**: Delete product with confirmation
- **REQ-FE-075**: Bulk delete functionality
- **REQ-FE-076**: Product image upload (placeholder)

##### Admin Order Management
- **REQ-FE-077**: All orders list with pagination
- **REQ-FE-078**: Filter by status, date range
- **REQ-FE-079**: Update order status dropdown
- **REQ-FE-080**: View order details modal
- **REQ-FE-081**: Export orders to CSV

##### Error Pages
- **REQ-FE-082**: 404 Not Found page
- **REQ-FE-083**: 403 Unauthorized page
- **REQ-FE-084**: 500 Server Error page
- **REQ-FE-085**: Generic error boundary

#### 2.2.4 UI/UX Components
- **REQ-FE-086**: Responsive navigation bar
- **REQ-FE-087**: Footer with links
- **REQ-FE-088**: Loading spinners/skeletons
- **REQ-FE-089**: Toast notifications (success/error)
- **REQ-FE-090**: Confirmation dialogs
- **REQ-FE-091**: Modal components
- **REQ-FE-092**: Dropdown menus
- **REQ-FE-093**: Form input components (React Hook Form + Zod)
- **REQ-FE-094**: Button variants (primary, secondary, destructive)
- **REQ-FE-095**: Badge/chip components
- **REQ-FE-096**: Card components
- **REQ-FE-097**: Animated transitions (Framer Motion)
- **REQ-FE-098**: Dark mode toggle
- **REQ-FE-099**: Accessibility compliance (WCAG 2.1 AA)

---

## 3. NON-FUNCTIONAL REQUIREMENTS

### 3.1 Performance
- **REQ-NFR-001**: Page load time < 2 seconds
- **REQ-NFR-002**: API response time < 500ms
- **REQ-NFR-003**: Database queries optimized with indexes
- **REQ-NFR-004**: Image lazy loading
- **REQ-NFR-005**: Code splitting for route-based bundles

### 3.2 Security
- **REQ-NFR-006**: All API endpoints secured with JWT
- **REQ-NFR-007**: Role-based access control enforced
- **REQ-NFR-008**: Input validation on client and server
- **REQ-NFR-009**: SQL injection prevention (JPA/Hibernate)
- **REQ-NFR-010**: XSS protection
- **REQ-NFR-011**: CORS configured properly
- **REQ-NFR-012**: Sensitive data not logged

### 3.3 Scalability
- **REQ-NFR-013**: Microservices independently deployable
- **REQ-NFR-014**: Stateless services for horizontal scaling
- **REQ-NFR-015**: Database connection pooling
- **REQ-NFR-016**: Circuit breaker pattern (Resilience4j)

### 3.4 Maintainability
- **REQ-NFR-017**: Clean code architecture (SOLID principles)
- **REQ-NFR-018**: Consistent naming conventions
- **REQ-NFR-019**: Comprehensive error messages
- **REQ-NFR-020**: Logging (SLF4J/Logback)
- **REQ-NFR-021**: API documentation (Swagger)
- **REQ-NFR-022**: README with setup instructions

### 3.5 Usability
- **REQ-NFR-023**: Mobile-first responsive design
- **REQ-NFR-024**: Intuitive navigation
- **REQ-NFR-025**: Clear error messages
- **REQ-NFR-026**: Loading states for async operations
- **REQ-NFR-027**: Smooth animations (60fps)
- **REQ-NFR-028**: Consistent design language

---

## 4. TECHNICAL STACK

### 4.1 Backend
- Java 21
- Spring Boot 3.4.x / 3.5.x
- Spring Cloud Gateway
- Spring Data JPA
- Spring Security OAuth2 Resource Server
- Eureka Discovery Server
- PostgreSQL 15+
- Keycloak 23+
- Lombok
- Resilience4j
- Springdoc OpenAPI (Swagger)
- Maven

### 4.2 Frontend
- Next.js 16 (App Router)
- TypeScript 5+
- React 19
- Tailwind CSS 4
- shadcn/ui components
- TanStack Query v5
- Axios
- React Hook Form
- Zod validation
- Lucide icons
- Zustand (state management)
- next-auth (authentication)

### 4.3 DevOps
- Docker & Docker Compose
- PostgreSQL containers
- Keycloak container

---

## 5. DATA MODELS

### 5.1 Product Entity
```java
Long id
String name (required, min=3, max=100)
String description (max=1000)
BigDecimal price (required, min=0)
String imageUrl
String category
Integer stockQuantity (default=0)
LocalDateTime createdAt
LocalDateTime updatedAt
```

### 5.2 Order Entity
```java
Long id
String orderNumber (auto-generated)
String userId (from JWT)
String customerName (required)
String customerEmail
String phoneNumber (required)
String shippingAddress (required)
BigDecimal totalAmount (required)
OrderStatus status (PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED)
LocalDateTime createdAt
LocalDateTime updatedAt
List<OrderItem> items
```

### 5.3 OrderItem Entity
```java
Long id
Long orderId
String productName
BigDecimal price
Integer quantity
```

---

## 6. API ENDPOINTS

### 6.1 Product Service (`/api/product`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/` | Public | Get all products (paginated) |
| GET | `/{id}` | Public | Get product by ID |
| GET | `/search?q={query}` | Public | Search products |
| POST | `/` | Admin | Create new product |
| PUT | `/{id}` | Admin | Update product |
| DELETE | `/{id}` | Admin | Delete product |

### 6.2 Order Service (`/api/order`)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/` | Authenticated | Place new order |
| GET | `/my-orders` | Authenticated | Get user's orders |
| GET | `/{id}` | Authenticated | Get order details |
| GET | `/all` | Admin | Get all orders |
| PUT | `/{id}/status` | Admin | Update order status |

---

## 7. USER STORIES

### 7.1 Customer Stories
1. As a customer, I want to browse products so I can find items to purchase
2. As a customer, I want to search products by name so I can quickly find what I need
3. As a customer, I want to filter products by category and price so I can narrow my choices
4. As a customer, I want to add products to my cart so I can purchase multiple items
5. As a customer, I want to view my cart so I can review items before checkout
6. As a customer, I want to place an order so I can purchase selected items
7. As a customer, I want to view my order history so I can track my purchases
8. As a customer, I want to see order status so I know when my items will arrive

### 7.2 Admin Stories
1. As an admin, I want to add new products so customers can purchase them
2. As an admin, I want to update product details so information stays current
3. As an admin, I want to delete products so discontinued items are removed
4. As an admin, I want to view all orders so I can manage fulfillment
5. As an admin, I want to update order status so customers are informed
6. As an admin, I want to see dashboard statistics so I can monitor business performance

---

## 8. ACCEPTANCE CRITERIA

### 8.1 Backend
- ✅ All services start without errors
- ✅ JWT authentication works on all protected endpoints
- ✅ Role-based authorization enforced
- ✅ CRUD operations work for products and orders
- ✅ Validation errors return 400 with clear messages
- ✅ Unauthorized access returns 403
- ✅ Swagger UI accessible at `/swagger-ui.html`
- ✅ Docker Compose starts all services successfully

### 8.2 Frontend
- ✅ All pages render without errors
- ✅ Authentication redirects work correctly
- ✅ Admin features hidden for non-admin users
- ✅ Forms validate input before submission
- ✅ API errors display user-friendly messages
- ✅ Loading states show during async operations
- ✅ Cart persists across page refreshes
- ✅ Responsive design works on mobile/tablet/desktop
- ✅ Animations smooth (60fps)
- ✅ Dark mode toggle works

---

## 9. OUT OF SCOPE (Future Enhancements)
- Payment gateway integration
- Real-time inventory sync
- Email notifications
- Product reviews and ratings
- Wishlist functionality
- Advanced analytics dashboard
- Multi-language support
- Image upload to cloud storage
- Unit and integration tests (mention in README as TODO)

---

## 10. DELIVERABLES
1. ✅ Complete backend microservices with RBAC
2. ✅ Complete frontend application with all pages
3. ✅ Docker Compose configuration
4. ✅ API documentation (Swagger)
5. ✅ README with setup instructions
6. ✅ Architecture diagram
7. ✅ Project structure documentation

---

## 11. SUCCESS METRICS
- All functional requirements implemented
- No console errors in browser or server logs
- Responsive design verified on 3+ screen sizes
- Authentication flow works end-to-end
- Admin can perform CRUD operations
- Customer can browse and place orders
- Code follows established best practices
- Project can be demoed in interview setting

---

**Document Version**: 1.0  
**Last Updated**: 2025-01-27  
**Status**: APPROVED - Ready for Implementation
