# Requirements Document

## Introduction

This specification details the production-quality enhancements for an existing E-Commerce Microservices Platform. The platform consists of a Next.js 16 frontend with Spring Boot 3.4/3.5 microservices backend (Product Service, Order Service) orchestrated through Spring Cloud Gateway and Eureka Discovery Server, with Keycloak providing authentication and authorization. The requirements address critical bugs, missing features, security hardening, and user experience improvements to transform the platform from a prototype to a production-ready system.

## Glossary

- **API_Gateway**: Spring Cloud Gateway that routes requests to downstream microservices and enforces security policies
- **Product_Service**: Spring Boot microservice managing product catalog on port 8080 with PostgreSQL database on port 5433
- **Order_Service**: Spring Boot microservice managing customer orders on port 8081 with PostgreSQL database on port 5434
- **Discovery_Server**: Netflix Eureka service registry running on port 8761
- **Frontend**: Next.js 16 application using App Router, running on port 3000
- **BFF**: Backend-For-Frontend proxy route at `/api/proxy` that forwards requests to API_Gateway
- **Keycloak**: Identity and access management server on port 8180 with realm `spring-boot-microservices-realm`
- **Admin_Role**: User with roles `app_admin` or `merchant` who can manage products and view all orders
- **User_Role**: User with role `app_user` who can browse products, place orders, and view their own orders
- **JWT**: JSON Web Token issued by Keycloak for authenticated requests
- **Cart_Store**: Zustand state management store for shopping cart with persistence
- **TanStack_Query**: React Query library for server state management with caching and invalidation
- **RBAC**: Role-Based Access Control enforced at API Gateway and Frontend middleware levels
- **Shadcn_UI**: Component library built on Radix UI with Tailwind CSS styling
- **React_Hook_Form**: Form validation library integrated with Zod schemas
- **Product**: Entity with fields: id, name, description, price, imageUrl, category, stockQuantity
- **Order**: Entity with fields: id, orderNumber, userId, status, totalPrice, items, createdAt
- **Order_Status**: Enum with values PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
- **CircuitBreaker**: Resilience4j component that prevents cascading failures between services

## Requirements

### Requirement 1: API Gateway Security Hardening

**User Story:** As a system administrator, I want the API Gateway to enforce JWT-based authentication and role-based authorization, so that unauthorized users cannot access protected resources.

#### Acceptance Criteria

1. WHEN a request arrives at the API_Gateway without a valid JWT, THEN THE API_Gateway SHALL return HTTP 401 Unauthorized
2. WHEN a User_Role attempts to POST to `/api/product`, THEN THE API_Gateway SHALL return HTTP 403 Forbidden
3. WHEN an Admin_Role sends a POST request to `/api/product` with a valid JWT, THEN THE API_Gateway SHALL forward the request to Product_Service with the JWT in the Authorization header
4. THE API_Gateway SHALL extract realm_access roles and resource_access roles from the JWT and use them for authorization decisions
5. WHEN the API_Gateway receives a request for `/eureka/**`, THEN THE API_Gateway SHALL permit the request without authentication
6. THE API_Gateway SHALL add a TokenRelay filter to all downstream service routes to propagate the JWT
7. THE API_Gateway SHALL configure CORS to allow requests from `http://localhost:3000` with credentials

### Requirement 2: Product Service Entity Enhancement

**User Story:** As a merchant, I want products to have complete metadata including images, categories, and stock levels, so that customers can make informed purchase decisions.

#### Acceptance Criteria

1. THE Product entity SHALL include an `imageUrl` field of type String to store product image URLs
2. THE Product entity SHALL include a `category` field of type String to classify products
3. THE Product entity SHALL include a `stockQuantity` field of type Integer to track available inventory
4. WHEN Product_Service persists a Product, THEN THE Product_Service SHALL validate that stockQuantity is not negative
5. WHEN Product_Service updates stockQuantity to zero, THEN THE Product SHALL remain retrievable with stockQuantity value of 0

### Requirement 3: Product Service CRUD Operations

**User Story:** As a merchant, I want to create, read, update, and delete products through RESTful APIs, so that I can manage the product catalog.

#### Acceptance Criteria

1. WHEN an Admin_Role sends a POST request to `/api/product` with valid Product data, THEN THE Product_Service SHALL persist the product and return HTTP 201 Created
2. WHEN a request is made to GET `/api/product/{id}` with an existing product ID, THEN THE Product_Service SHALL return the Product with HTTP 200 OK
3. WHEN a request is made to GET `/api/product/{id}` with a non-existent product ID, THEN THE Product_Service SHALL return HTTP 404 Not Found
4. WHEN an Admin_Role sends a PUT request to `/api/product/{id}` with updated Product data, THEN THE Product_Service SHALL update the product and return HTTP 200 OK
5. WHEN an Admin_Role sends a DELETE request to `/api/product/{id}`, THEN THE Product_Service SHALL remove the product and return HTTP 204 No Content
6. THE Product_Service SHALL validate all incoming Product requests using `@Valid` annotation with JSR-303 constraints

### Requirement 4: Product Service Error Handling

**User Story:** As a frontend developer, I want consistent error responses from Product Service, so that I can display meaningful messages to users.

#### Acceptance Criteria

1. WHEN Product_Service encounters a validation error, THEN THE Product_Service SHALL return HTTP 400 Bad Request with a JSON error response containing field-level error messages
2. WHEN Product_Service encounters a resource not found condition, THEN THE Product_Service SHALL return HTTP 404 Not Found with a JSON error response containing the error message
3. WHEN Product_Service encounters an unexpected exception, THEN THE Product_Service SHALL return HTTP 500 Internal Server Error with a JSON error response containing a generic error message
4. THE Product_Service SHALL use a `@RestControllerAdvice` global exception handler to catch and format all exceptions
5. THE Product_Service error response SHALL include fields: timestamp, status, error, message, path

### Requirement 5: Product Service Documentation

**User Story:** As an API consumer, I want interactive API documentation for Product Service, so that I can understand available endpoints and test requests.

#### Acceptance Criteria

1. THE Product_Service SHALL expose Springdoc OpenAPI documentation at `/swagger-ui/index.html`
2. THE Product_Service SHALL expose OpenAPI JSON specification at `/v3/api-docs`
3. THE Product_Service OpenAPI documentation SHALL include descriptions for all endpoints, request bodies, and response schemas
4. WHEN a developer accesses `/swagger-ui/index.html`, THEN THE Product_Service SHALL display an interactive Swagger UI
5. THE Product_Service SHALL include `@Operation`, `@ApiResponse`, and `@Parameter` annotations on controller methods

### Requirement 6: Order Service Entity Enhancement

**User Story:** As a customer, I want my orders to have unique identifiers and track their fulfillment status, so that I can monitor my purchases.

#### Acceptance Criteria

1. THE Order entity SHALL include a `userId` field of type String extracted from JWT claims
2. THE Order entity SHALL include an `orderNumber` field of type String with a unique UUID generated on creation
3. THE Order entity SHALL include a `status` field of type Order_Status enum with default value PENDING
4. THE Order entity SHALL include a `totalPrice` field of type BigDecimal calculated from order items
5. THE Order entity SHALL include a `createdAt` field of type LocalDateTime with automatic timestamp on creation
6. WHEN Order_Service creates an Order, THEN THE Order_Service SHALL automatically generate orderNumber as a UUID string

### Requirement 7: Order Service User-Specific Retrieval

**User Story:** As a customer, I want to retrieve only my own orders, so that my purchase history remains private.

#### Acceptance Criteria

1. WHEN a User_Role sends a GET request to `/api/order` with a valid JWT, THEN THE Order_Service SHALL extract userId from the JWT and return only orders matching that userId
2. WHEN an Admin_Role sends a GET request to `/api/order`, THEN THE Order_Service SHALL return all orders regardless of userId
3. THE Order_Service SHALL extract userId from the JWT claim `sub` or `preferred_username`
4. WHEN Order_Service receives a request without a userId in the JWT, THEN THE Order_Service SHALL return HTTP 401 Unauthorized
5. THE Order_Service SHALL order results by createdAt descending

### Requirement 8: Order Service Error Handling

**User Story:** As a frontend developer, I want consistent error responses from Order Service, so that I can handle failures gracefully.

#### Acceptance Criteria

1. WHEN Order_Service encounters a validation error, THEN THE Order_Service SHALL return HTTP 400 Bad Request with a JSON error response
2. WHEN Order_Service encounters a circuit breaker open state, THEN THE Order_Service SHALL return HTTP 503 Service Unavailable with the fallback message
3. WHEN Order_Service encounters an unexpected exception, THEN THE Order_Service SHALL return HTTP 500 Internal Server Error with a JSON error response
4. THE Order_Service SHALL use a `@RestControllerAdvice` global exception handler
5. THE Order_Service error response SHALL include fields: timestamp, status, error, message, path

### Requirement 9: Order Service CircuitBreaker Configuration Fix

**User Story:** As a system administrator, I want the Order Service circuit breaker to reference the correct service name, so that resilience patterns work correctly.

#### Acceptance Criteria

1. THE Order_Service CircuitBreaker annotation SHALL use name `productService` instead of `inventory`
2. THE Order_Service application.properties SHALL define resilience4j configuration for instance name `productService`
3. WHEN Product_Service is unavailable, THEN THE Order_Service Circuit Breaker SHALL open after configured failure threshold
4. WHEN the Circuit Breaker is open, THEN THE Order_Service SHALL invoke the fallback method and return HTTP 503 Service Unavailable
5. THE Order_Service fallback method signature SHALL match the original method signature plus RuntimeException parameter

### Requirement 10: Order Service Documentation

**User Story:** As an API consumer, I want interactive API documentation for Order Service, so that I can understand available endpoints.

#### Acceptance Criteria

1. THE Order_Service SHALL expose Springdoc OpenAPI documentation at `/swagger-ui/index.html`
2. THE Order_Service SHALL expose OpenAPI JSON specification at `/v3/api-docs`
3. THE Order_Service OpenAPI documentation SHALL include descriptions for all endpoints
4. WHEN a developer accesses `/swagger-ui/index.html`, THEN THE Order_Service SHALL display an interactive Swagger UI
5. THE Order_Service SHALL include `@Operation`, `@ApiResponse`, and `@Parameter` annotations on controller methods

### Requirement 11: API Gateway Route Configuration Fix

**User Story:** As a system administrator, I want unique route identifiers in API Gateway configuration, so that route registration works correctly.

#### Acceptance Criteria

1. THE API_Gateway application.properties SHALL NOT contain duplicate route IDs
2. THE API_Gateway SHALL define exactly one route with id `order-service` for path `/api/order/**`
3. THE API_Gateway SHALL define exactly one route with id `product-service` for path `/api/product/**`
4. WHEN API_Gateway starts, THEN THE API_Gateway SHALL register all routes without conflicts
5. THE API_Gateway SHALL log route registration details at INFO level

### Requirement 12: Frontend API Client Implementation

**User Story:** As a frontend developer, I want a centralized API client with automatic authentication, so that I don't duplicate request logic.

#### Acceptance Criteria

1. THE Frontend SHALL provide an Axios instance configured to use base URL `/api/proxy`
2. THE Frontend Axios instance SHALL include a request interceptor that adds the `Authorization` header from the session
3. THE Frontend Axios instance SHALL include a response interceptor that catches errors and displays toast notifications
4. THE Frontend SHALL define TypeScript interfaces for all API request and response types
5. WHEN an API request fails with HTTP 401, THEN THE Frontend SHALL redirect to the login page

### Requirement 13: Frontend Product Listing with TanStack Query

**User Story:** As a user, I want to browse products with search, filtering, and pagination, so that I can find items efficiently.

#### Acceptance Criteria

1. WHEN a user navigates to `/products`, THEN THE Frontend SHALL fetch products using TanStack_Query with query key `['products', filters]`
2. WHILE products are loading, THE Frontend SHALL display skeleton loaders for product cards
3. THE Frontend products page SHALL include a search input that filters products by name
4. THE Frontend products page SHALL include category filter buttons that filter by Product category field
5. THE Frontend products page SHALL include price range filter that filters products by minimum and maximum price
6. THE Frontend SHALL implement pagination with 12 products per page
7. THE Frontend SHALL display products in a responsive grid with 1 column on mobile, 2 on tablet, 4 on desktop
8. WHEN TanStack_Query cache is stale, THEN THE Frontend SHALL refetch products in the background

### Requirement 14: Frontend Product Card Animations

**User Story:** As a user, I want visually engaging product cards with smooth animations, so that the shopping experience feels premium.

#### Acceptance Criteria

1. WHEN a product card enters the viewport, THEN THE Frontend SHALL animate the card with a fade-in and slide-up effect
2. WHEN a user hovers over a product card, THEN THE Frontend SHALL scale the card to 1.05 and add a shadow
3. WHEN a user hovers over the product image, THEN THE Frontend SHALL scale the image to 1.1 with a smooth transition
4. THE Frontend product grid SHALL use staggered animation with 50ms delay between each card
5. THE Frontend SHALL use Tailwind CSS animate utilities and CSS transitions for all animations

### Requirement 15: Frontend Product Details Page

**User Story:** As a user, I want to view detailed product information with an image gallery, so that I can make informed purchase decisions.

#### Acceptance Criteria

1. WHEN a user navigates to `/products/[id]`, THEN THE Frontend SHALL fetch product details using TanStack_Query with query key `['product', id]`
2. THE Frontend product details page SHALL display product name, description, price, category, and stock quantity
3. THE Frontend product details page SHALL display product imageUrl in a large image container
4. THE Frontend product details page SHALL include a quantity selector with increment and decrement buttons
5. WHEN a user clicks "Add to Cart", THEN THE Frontend SHALL add the product to Cart_Store with the selected quantity
6. THE Frontend SHALL display a toast notification confirming the item was added to cart
7. THE Frontend product details page SHALL display a "Related Products" section with 4 products from the same category
8. WHEN stockQuantity is 0, THEN THE Frontend SHALL disable the "Add to Cart" button and display "Out of Stock"

### Requirement 16: Frontend Cart Optimistic Updates

**User Story:** As a user, I want instant feedback when updating cart quantities, so that the interface feels responsive.

#### Acceptance Criteria

1. WHEN a user increments cart item quantity, THEN THE Frontend SHALL immediately update the Cart_Store and UI without waiting for API calls
2. WHEN a user decrements cart item quantity to 0, THEN THE Frontend SHALL immediately remove the item from Cart_Store
3. THE Frontend cart page SHALL calculate total price reactively from Cart_Store state
4. THE Frontend cart page SHALL display shipping cost as FREE when total exceeds 999, otherwise 99
5. THE Frontend cart page SHALL persist cart state to localStorage using Zustand persist middleware

### Requirement 17: Frontend Checkout Form Validation

**User Story:** As a user, I want client-side form validation during checkout, so that I catch errors before submitting my order.

#### Acceptance Criteria

1. THE Frontend checkout page SHALL use React_Hook_Form for form state management
2. THE Frontend checkout page SHALL use Zod schema validation for all checkout fields
3. WHEN a user submits the checkout form with empty required fields, THEN THE Frontend SHALL display inline error messages below each field
4. THE Frontend checkout form SHALL validate name as non-empty string with minimum length 2
5. THE Frontend checkout form SHALL validate phone as a string matching pattern `^\+?[0-9]{10,15}$`
6. THE Frontend checkout form SHALL validate postalCode as a string matching pattern `^[0-9]{6}$`
7. WHEN validation passes, THEN THE Frontend SHALL submit the order to POST `/api/proxy/api/order`

### Requirement 18: Frontend Order Placement Flow

**User Story:** As a user, I want to place orders and receive confirmation, so that I can complete my purchase.

#### Acceptance Criteria

1. WHEN a user clicks "Place Order" on checkout page, THEN THE Frontend SHALL send a POST request to `/api/proxy/api/order` with order items and shipping details
2. WHEN the order is successfully placed, THEN THE Frontend SHALL clear the Cart_Store
3. WHEN the order is successfully placed, THEN THE Frontend SHALL display a success toast notification
4. WHEN the order is successfully placed, THEN THE Frontend SHALL redirect to `/orders` page
5. WHEN the order fails, THEN THE Frontend SHALL display an error toast with the error message from the API response

### Requirement 19: Frontend Order History Display

**User Story:** As a user, I want to view my order history with status indicators, so that I can track my purchases.

#### Acceptance Criteria

1. WHEN a user navigates to `/orders`, THEN THE Frontend SHALL fetch orders using TanStack_Query with query key `['orders']`
2. WHILE orders are loading, THE Frontend SHALL display skeleton loaders
3. THE Frontend orders page SHALL display orders in reverse chronological order
4. THE Frontend SHALL display order status with color-coded badges: orange for PENDING, blue for SHIPPED, green for DELIVERED
5. THE Frontend SHALL display order status icons using lucide-react: Clock for PENDING, Truck for SHIPPED, CheckCircle2 for DELIVERED
6. WHEN a user is not authenticated, THEN THE Frontend SHALL redirect to `/login` page
7. THE Frontend orders page SHALL display order items in an expandable section for each order

### Requirement 20: Frontend Admin Dashboard

**User Story:** As an admin, I want a dashboard to manage products and orders, so that I can oversee the platform.

#### Acceptance Criteria

1. WHEN an Admin_Role navigates to `/admin`, THEN THE Frontend SHALL display the admin dashboard
2. WHEN a User_Role attempts to access `/admin`, THEN THE Frontend middleware SHALL redirect to `/unauthorized` page
3. THE Frontend admin dashboard SHALL display statistics cards showing total products, total orders, pending orders, and revenue
4. THE Frontend admin dashboard SHALL display a table of all products with inline edit and delete actions
5. THE Frontend admin dashboard SHALL display a table of all orders with status update dropdown
6. WHEN an admin updates product data, THEN THE Frontend SHALL send a PUT request to `/api/proxy/api/product/{id}`
7. WHEN an admin deletes a product, THEN THE Frontend SHALL display a confirmation dialog before sending DELETE request

### Requirement 21: Frontend Add Product Form Validation

**User Story:** As a merchant, I want validated product creation forms, so that I submit complete and correct product data.

#### Acceptance Criteria

1. THE Frontend add-product page SHALL use React_Hook_Form for form state management
2. THE Frontend add-product page SHALL use Zod schema validation for all product fields
3. THE Frontend add-product form SHALL validate name as non-empty string with minimum length 3
4. THE Frontend add-product form SHALL validate description as non-empty string with minimum length 10
5. THE Frontend add-product form SHALL validate price as a positive number greater than 0
6. THE Frontend add-product form SHALL validate stockQuantity as a non-negative integer
7. WHEN validation fails, THEN THE Frontend SHALL display inline error messages below each field

### Requirement 22: Frontend Authentication Token Refresh

**User Story:** As a user, I want my session to remain active without repeated logins, so that I have a seamless experience.

#### Acceptance Criteria

1. THE Frontend next-auth configuration SHALL include a JWT callback that stores the refresh_token from Keycloak
2. WHEN the access token expires, THEN THE Frontend SHALL attempt to refresh the token using the refresh_token
3. WHEN token refresh succeeds, THEN THE Frontend SHALL update the session with the new access_token
4. WHEN token refresh fails, THEN THE Frontend SHALL clear the session and redirect to `/login`
5. THE Frontend SHALL attempt token refresh 5 minutes before the access token expiry time

### Requirement 23: Frontend Role-Based Menu Display

**User Story:** As a user, I want to see only menu items relevant to my role, so that the interface is not cluttered.

#### Acceptance Criteria

1. WHEN an Admin_Role is logged in, THEN THE Frontend Navbar SHALL display links: Dashboard, Add Product, Products, Orders, Profile
2. WHEN a User_Role is logged in, THEN THE Frontend Navbar SHALL display links: Products, Orders, Profile
3. WHEN no user is logged in, THEN THE Frontend Navbar SHALL display links: Products, Login
4. THE Frontend Navbar SHALL extract roles from the session object provided by next-auth
5. THE Frontend Navbar SHALL display cart icon with badge showing total item count for all users

### Requirement 24: Frontend Loading States and Skeletons

**User Story:** As a user, I want visual feedback during data loading, so that I know the application is working.

#### Acceptance Criteria

1. WHILE TanStack_Query is fetching data, THE Frontend SHALL display skeleton loaders matching the layout of the content
2. THE Frontend product grid skeleton SHALL consist of 12 rectangular cards with animated pulse effect
3. THE Frontend order list skeleton SHALL consist of 3 rectangular blocks with animated pulse effect
4. THE Frontend product details skeleton SHALL display layout with image placeholder, title lines, and action buttons
5. THE Frontend SHALL use Tailwind `animate-pulse` class for skeleton animations

### Requirement 25: Frontend Toast Notifications

**User Story:** As a user, I want toast notifications for all actions, so that I receive immediate feedback.

#### Acceptance Criteria

1. WHEN a user adds a product to cart, THEN THE Frontend SHALL display a success toast with message "Added to cart"
2. WHEN a user removes a product from cart, THEN THE Frontend SHALL display an info toast with message "Removed from cart"
3. WHEN an API request fails, THEN THE Frontend SHALL display an error toast with the error message
4. WHEN an admin updates a product, THEN THE Frontend SHALL display a success toast with message "Product updated"
5. THE Frontend toast notifications SHALL auto-dismiss after 3000 milliseconds
6. THE Frontend SHALL use shadcn/ui Toast component for all notifications
7. THE Frontend toast SHALL appear in the top-right corner of the viewport

### Requirement 26: Frontend Confirmation Dialogs

**User Story:** As a user, I want confirmation before destructive actions, so that I avoid accidental deletions.

#### Acceptance Criteria

1. WHEN an admin clicks delete on a product, THEN THE Frontend SHALL display a confirmation dialog with message "Are you sure you want to delete this product?"
2. WHEN a user confirms deletion, THEN THE Frontend SHALL send the DELETE request to the API
3. WHEN a user cancels deletion, THEN THE Frontend SHALL close the dialog without making API calls
4. THE Frontend confirmation dialog SHALL include "Cancel" and "Delete" buttons
5. THE Frontend SHALL use shadcn/ui AlertDialog component for confirmations

### Requirement 27: Frontend Responsive Design

**User Story:** As a user on mobile, I want a fully responsive interface, so that I can shop on any device.

#### Acceptance Criteria

1. THE Frontend SHALL use mobile-first responsive design with Tailwind CSS breakpoints
2. THE Frontend Navbar SHALL collapse into a hamburger menu on screens smaller than 768px
3. THE Frontend product grid SHALL display 1 column on mobile, 2 columns on tablet, 4 columns on desktop
4. THE Frontend checkout page SHALL stack form and summary sections vertically on mobile
5. THE Frontend admin dashboard SHALL switch to vertical card layout on mobile
6. THE Frontend SHALL use Tailwind responsive classes: `sm:`, `md:`, `lg:`, `xl:`

### Requirement 28: Frontend Dark Mode Support

**User Story:** As a user, I want to toggle between light and dark modes, so that I can customize my viewing experience.

#### Acceptance Criteria

1. THE Frontend SHALL provide a theme toggle button in the Navbar
2. WHEN a user clicks the theme toggle, THEN THE Frontend SHALL switch between light and dark themes
3. THE Frontend SHALL persist the selected theme to localStorage with key `theme`
4. WHEN the Frontend loads, THEN THE Frontend SHALL apply the saved theme from localStorage or default to system preference
5. THE Frontend SHALL use Tailwind dark mode with class strategy
6. THE Frontend SHALL use CSS variables defined in `globals.css` for colors that adapt to the theme

### Requirement 29: Frontend Homepage Dynamic Carousel

**User Story:** As a visitor, I want an engaging homepage with a dynamic hero carousel, so that I am attracted to featured products.

#### Acceptance Criteria

1. THE Frontend homepage SHALL display a carousel component with 3 hero slides
2. THE Frontend carousel SHALL auto-advance slides every 5000 milliseconds
3. WHEN a user clicks a carousel navigation dot, THEN THE Frontend SHALL immediately switch to the corresponding slide
4. THE Frontend carousel slides SHALL transition with a fade and slide animation
5. THE Frontend carousel SHALL display call-to-action buttons overlaid on each slide
6. THE Frontend carousel SHALL be pausable on hover

### Requirement 30: Frontend Animated Product Sliders

**User Story:** As a visitor, I want animated product sliders on the homepage, so that I discover products in an engaging way.

#### Acceptance Criteria

1. THE Frontend homepage SHALL display at least 2 product slider sections: "Trending Now" and "New Arrivals"
2. THE Frontend product slider SHALL display 8 products in a horizontal scrollable container
3. WHEN a user hovers over the product slider, THEN THE Frontend SHALL pause auto-scrolling
4. THE Frontend product slider SHALL auto-scroll products every 3000 milliseconds
5. THE Frontend product slider SHALL support manual scrolling with mouse drag or touch gestures
6. THE Frontend product slider cards SHALL animate with staggered entrance effects

### Requirement 31: Frontend Unauthorized Page

**User Story:** As a user without sufficient permissions, I want a clear message when access is denied, so that I understand why I cannot proceed.

#### Acceptance Criteria

1. WHEN the Frontend middleware detects insufficient roles for a protected route, THEN THE Frontend SHALL redirect to `/unauthorized` page
2. THE Frontend unauthorized page SHALL display a 403 icon and message "Access Denied"
3. THE Frontend unauthorized page SHALL display the user's current roles
4. THE Frontend unauthorized page SHALL include a "Return Home" button that navigates to `/`
5. THE Frontend unauthorized page SHALL log the access attempt to browser console for debugging

### Requirement 32: Frontend 404 Page

**User Story:** As a user, I want a helpful page when I navigate to a non-existent route, so that I can return to valid pages.

#### Acceptance Criteria

1. WHEN a user navigates to a non-existent route, THEN THE Frontend SHALL display the custom 404 page
2. THE Frontend 404 page SHALL display an animated illustration or icon
3. THE Frontend 404 page SHALL display message "Page Not Found"
4. THE Frontend 404 page SHALL include a search bar to find products
5. THE Frontend 404 page SHALL include navigation buttons: "Go Home" and "Browse Products"

### Requirement 33: Infrastructure Docker Compose Setup

**User Story:** As a developer, I want a Docker Compose file to run the entire stack locally, so that I can develop and test efficiently.

#### Acceptance Criteria

1. THE Docker Compose file SHALL define services: keycloak, postgres-product, postgres-order, discovery-server, api-gateway, product-service, order-service, frontend
2. THE Docker Compose file SHALL use environment variables for all credentials and ports
3. THE Docker Compose file SHALL define health checks for all database services
4. WHEN a developer runs `docker-compose up`, THEN THE system SHALL start all services in dependency order
5. THE Docker Compose file SHALL create named volumes for database persistence
6. THE Docker Compose file SHALL define a custom network for service communication

### Requirement 34: Infrastructure Environment Variable Configuration

**User Story:** As a developer, I want externalized configuration for sensitive data, so that credentials are not hardcoded.

#### Acceptance Criteria

1. THE backend services SHALL read database credentials from environment variables: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`
2. THE API_Gateway SHALL read Keycloak configuration from environment variables: `KEYCLOAK_ISSUER_URI`, `KEYCLOAK_JWK_SET_URI`
3. THE Frontend SHALL read Keycloak client configuration from environment variables: `KEYCLOAK_ID`, `KEYCLOAK_SECRET`, `KEYCLOAK_ISSUER`
4. THE Docker Compose file SHALL define a `.env.example` file with placeholder values
5. WHEN environment variables are missing, THEN THE services SHALL log error messages and fail to start

### Requirement 35: Documentation Architecture Diagram

**User Story:** As a new developer, I want an architecture diagram, so that I understand the system structure quickly.

#### Acceptance Criteria

1. THE README SHALL include an architecture diagram showing all services and their connections
2. THE architecture diagram SHALL indicate ports for each service
3. THE architecture diagram SHALL show the request flow from Frontend through BFF, API_Gateway, to microservices
4. THE architecture diagram SHALL indicate database connections for each service
5. THE architecture diagram SHALL show Keycloak integration with API_Gateway and Frontend

### Requirement 36: Documentation Setup Guide

**User Story:** As a new developer, I want a step-by-step setup guide, so that I can run the platform locally.

#### Acceptance Criteria

1. THE README SHALL include prerequisites: Java 21, Node.js 20+, Docker, Maven
2. THE README SHALL include steps to clone the repository and install dependencies
3. THE README SHALL include steps to start infrastructure services with Docker Compose
4. THE README SHALL include steps to run backend services with Maven
5. THE README SHALL include steps to run frontend with npm
6. THE README SHALL include steps to configure Keycloak realm and clients
7. THE README SHALL include steps to seed initial data for testing

### Requirement 37: Documentation API Reference

**User Story:** As an API consumer, I want a comprehensive API reference, so that I understand all available endpoints.

#### Acceptance Criteria

1. THE README SHALL include links to Swagger UI for Product_Service and Order_Service
2. THE README SHALL document all Product_Service endpoints: GET /api/product, POST /api/product, GET /api/product/{id}, PUT /api/product/{id}, DELETE /api/product/{id}
3. THE README SHALL document all Order_Service endpoints: POST /api/order, GET /api/order
4. THE README SHALL include example request and response payloads for each endpoint
5. THE README SHALL document required roles for each endpoint

### Requirement 38: Backend Logging Implementation

**User Story:** As a developer, I want structured logging in backend services, so that I can troubleshoot issues efficiently.

#### Acceptance Criteria

1. THE Product_Service SHALL use SLF4J with Logback for logging
2. THE Product_Service SHALL log all incoming requests at INFO level with format: `[REQUEST] {method} {path} - {userId}`
3. THE Product_Service SHALL log all exceptions at ERROR level with stack traces
4. THE Order_Service SHALL use SLF4J with Logback for logging
5. THE Order_Service SHALL log order creation events at INFO level with orderNumber
6. THE backend services SHALL output logs in JSON format for structured log aggregation

### Requirement 39: Backend Input Validation

**User Story:** As a backend developer, I want automatic input validation, so that invalid data is rejected early.

#### Acceptance Criteria

1. THE Product entity SHALL use `@NotBlank` annotation on name field
2. THE Product entity SHALL use `@NotBlank` annotation on description field
3. THE Product entity SHALL use `@DecimalMin("0.01")` annotation on price field
4. THE Product entity SHALL use `@Min(0)` annotation on stockQuantity field
5. THE Product_Service controller SHALL use `@Valid` annotation on request body parameters
6. WHEN validation fails, THEN THE Product_Service SHALL return HTTP 400 with field error details

### Requirement 40: Parser and Serializer Round-Trip Property

**User Story:** As a developer integrating with external systems, I want to ensure JSON serialization is correct, so that data integrity is maintained.

#### Acceptance Criteria

1. THE Product_Service SHALL serialize Product entities to JSON using Jackson
2. THE Product_Service SHALL deserialize JSON to Product entities using Jackson
3. FOR ALL valid Product JSON payloads, WHEN deserialized then serialized then deserialized, THE result SHALL equal the original Product object (round-trip property)
4. THE Order_Service SHALL serialize Order entities to JSON using Jackson
5. FOR ALL valid Order JSON payloads, WHEN deserialized then serialized then deserialized, THE result SHALL equal the original Order object (round-trip property)
