# System Architecture

## Overview

This is a multi-tenant SaaS application for inventory and sales management built with React and Express.js.

## Architecture Principles

### 1. Multi-Tenancy
- **Data Isolation**: Each tenant's data is isolated using `tenantId` in all database tables
- **Tenant Context**: Middleware ensures all requests are scoped to the authenticated user's tenant
- **Scalability**: Can support thousands of tenants on a single database instance

### 2. Frontend Architecture (React)

```
client/
├── features/          # Feature-based organization
│   ├── auth/         # Authentication feature
│   ├── dashboard/    # Dashboard feature
│   ├── inventory/    # Inventory management
│   ├── products/     # Product management
│   └── sales/        # Sales management
├── components/       # Shared UI components
├── services/         # API communication layer
└── store/           # Global state management
```

**Key Patterns:**
- Feature-based folder structure
- Component composition
- Custom hooks for reusable logic
- Centralized API services
- Route-based code splitting

### 3. Backend Architecture (Express)

```
server/
├── routes/           # API endpoints
├── controllers/      # Request handlers
├── services/         # Business logic
├── middleware/       # Request processing
└── database/         # Data access layer
```

**Key Patterns:**
- MVC-like architecture
- Service layer for business logic
- Middleware for cross-cutting concerns
- Repository pattern for data access

### 4. Database Schema (Multi-tenant)

**Core Entities:**
- **Tenant**: Organization/company
- **User**: Users belonging to a tenant
- **Product**: Products catalog
- **Inventory**: Stock levels by warehouse
- **Order**: Sales orders
- **Customer**: Customer database

**Multi-tenancy Strategy:**
- Shared database, shared schema
- Row-level isolation via `tenantId`
- Indexed for performance
- Cascade deletes for data cleanup

### 5. API Design

**REST Principles:**
- Resource-based URLs
- HTTP methods (GET, POST, PUT, DELETE)
- JSON request/response
- Proper status codes

**Authentication:**
- JWT-based authentication
- Token in Authorization header
- Refresh token mechanism
- Role-based access control

### 6. Key Features

#### Inventory Management
- Multi-warehouse support
- Real-time stock tracking
- Check-in/check-out operations
- Stock movement history
- Low stock alerts

#### Sales Management
- Order creation and tracking
- Invoice generation
- Customer management
- Payment processing
- Order fulfillment workflow

#### Analytics & Reporting
- Sales reports
- Inventory reports
- Customer analytics
- Revenue tracking

#### User Management
- Role-based access (Admin, Manager, User)
- Team collaboration
- Activity logging

### 7. Security

- Password hashing (bcrypt)
- JWT token authentication
- HTTPS enforcement
- CORS configuration
- Input validation
- SQL injection prevention (Prisma ORM)
- Rate limiting
- XSS protection (Helmet)

### 8. Performance

- Database indexing
- Redis caching
- API response pagination
- Lazy loading (frontend)
- Image optimization
- Code splitting

### 9. Scalability

- Horizontal scaling capability
- Stateless API servers
- Database connection pooling
- CDN for static assets
- Load balancing ready

### 10. DevOps

- Docker containerization
- Environment-based configuration
- Logging (Winston)
- Health check endpoints
- Database migrations (Prisma)

## Technology Stack

### Frontend
- React 18
- React Router (routing)
- Zustand (state management)
- TailwindCSS (styling)
- Axios (HTTP client)
- React Query (data fetching)
- Recharts (charts)

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL
- Redis
- JWT
- Winston (logging)

### Infrastructure
- Docker
- Docker Compose
- PostgreSQL
- Redis

## Development Workflow

1. **Setup**: Clone repo, install dependencies
2. **Database**: Run migrations, seed data
3. **Development**: Run dev servers (client + server)
4. **Testing**: Unit tests, integration tests
5. **Build**: Production builds
6. **Deploy**: Docker containers

## Next Steps

1. Implement authentication service
2. Build product management
3. Develop inventory tracking
4. Create sales workflows
5. Add reporting dashboard
6. Implement payment integration
7. Add email notifications
8. Build mobile app (React Native)

