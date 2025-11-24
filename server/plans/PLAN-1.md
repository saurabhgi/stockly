### Plan 1: Server-side implementation roadmap (no code)

#### Phase 1: Authentication
- Goal: Register, login, and profile retrieval with JWT.
- JWT includes userId, tenantId, role, and expiry; passwords hashed.
- Consistent error responses for invalid credentials, missing token, and expired token.
- Acceptance: Successful login returns token and user; unauthorized flows return 401 with a standard error body.

#### Phase 2: Tenant context
- Middleware derives tenantId from the authenticated user and attaches it to the request.
- All database access enforces tenantId; never accept tenantId from request body.
- Acceptance: Requests without tenant context return 400; cross-tenant access is impossible by design.

#### Phase 3: Products (reference module)
- Endpoints: list with pagination/sort/search, get, create, update, delete.
- Search across SKU, name, and category; sort fields are whitelisted.
- Validations for required fields and value ranges; enforce uniqueness on tenantId + SKU.
- Acceptance: Paginated responses include totals; duplicates within tenant return conflict; data is always tenant-scoped.

#### Phase 4: Customers
- Mirror the Products module conventions for endpoints, validation, and pagination.
- Optional uniqueness on email per tenant.
- Acceptance: Same response and validation standards; no cross-tenant leakage.

#### Phase 5: Warehouses, stock, and movements
- Endpoints: manage warehouses; query stock levels; record inventory movements.
- Movement types include check-in, check-out, transfer, and adjustment.
- Stock adjustments are transactional and prevent invalid negative states when disallowed.
- Acceptance: Movements atomically update stock; movement history is filterable and auditable.

#### Phase 6: Sales (orders, items, invoices)
- Endpoints to manage orders and order items; generate invoices.
- Server computes totals (subtotal, tax, discounts) and enforces status transitions.
- Acceptance: Totals stay consistent with items; invalid transitions are rejected; invoice numbers are unique per tenant.

#### Phase 7: Role-based access control (RBAC)
- Roles: admin, manager, user with least-privilege defaults.
- Sensitive write operations restricted by role; reads are appropriately limited.
- Acceptance: Unauthorized roles receive 403 with a standard error envelope.

#### Phase 8: Validation and error handling
- Centralized validation and error middleware with a stable error envelope (type, message, details, trace id).
- Acceptance: All endpoints return consistent validation errors with field-level details.

#### Phase 9: Observability and stability
- Structured logging with request correlation and tenant identifiers where available.
- Rate-limiting on authentication endpoints; unified error handler; health and readiness checks.
- Acceptance: Health exposes database connectivity; logs contain correlation identifiers and tenant context.

#### Phase 10: Testing
- Unit tests for services (auth, products, orders, stock adjustments).
- Integration tests for authentication, tenant isolation, uniqueness constraints, and transactional inventory updates.
- Acceptance: Tests cover happy paths and critical edge cases; seeded fixtures are tenant-isolated.

#### Phase 11: Performance and pagination
- Indexes for common filters (tenantId) and composites where beneficial (tenantId + SKU).
- Consider cursor-based pagination for large lists.
- Acceptance: List operations meet expected latency under target load; avoid N+1 patterns on critical paths.

#### Phase 12: Deployment readiness
- Document environment variables; use environment-based configuration.
- Automated migrations on deploy; optional idempotent seed routines for non-production.
- Acceptance: Container images build and run locally; startup includes health checks before reporting ready.

---

Label: Plan 1 (Server-side implementation roadmap)

