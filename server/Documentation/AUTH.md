# Authentication Module

This document captures the current state of the authentication stack implemented inside `server/src`. Logout token revocation is still pending; the remaining flows listed below are implemented.

## Overview

- **Tech stack**: Express controllers + Prisma ORM + bcrypt password hashing + JWT-based stateless sessions.
- **Primary flows shipped so far**:
  - Tenant-aware user registration
  - Email/password login
  - Authenticated `GET /me`
  - Password reset (request, verify token, reset)
  - Profile update (first/last name)
- **JWT**: Signed with `config.jwt.secret` (mirrors `process.env.JWT_SECRET`) and expires per `config.jwt.expire`. Payload currently stores `userId`, `tenantId`, `email`, `role`.

## Data Model Summary

| Table | Purpose | Key Fields |
|-------|---------|------------|
| `User` | Represents tenant-scoped users | `id`, `tenantId`, `email`, `password`, `firstName`, `lastName`, `role` |
| `Tenant` | Created during registration to isolate company data | `id`, `name`, `subdomain`, `plan` |
| `PasswordResetToken` | Tracks password reset requests | `id`, `userId`, `token`, `expiresAt`, `usedAt` |

Refer to `server/src/database/prisma/schema.prisma` for the authoritative schema.

## Endpoints

### Public

| Method | Path | Controller | Description |
|--------|------|------------|-------------|
| `POST` | `/api/auth/register` | `authController.register` | Creates tenant + user, returns JWT and basic profile |
| `POST` | `/api/auth/login` | `authController.login` | Authenticates email/password, returns JWT + user + tenant snapshot |
| `POST` | `/api/auth/forgot-password` | `authController.forgotPassword` | Issues (or silently ignores) password reset token |
| `POST` | `/api/auth/reset-password` | `authController.resetPassword` | Validates token and updates password |
| `GET` | `/api/auth/reset-password/verify` | `authController.verifyResetPasswordToken` | Confirms reset token validity; used by UI before accepting new password |

### Protected (JWT via `Authorization: Bearer <token>`)

| Method | Path | Controller | Description | Status |
|--------|------|------------|-------------|--------|
| `GET` | `/api/auth/me` | `authController.getMe` | Returns current user plus tenant info | ✅ |
| `POST` | `/api/auth/logout` | `authController.logout` | Placeholder; no token revocation yet | 🚧 |
| `PUT` | `/api/auth/update-profile` | `authController.updateProfile` | Updates first/last name for authenticated user | ✅ |

## Core Flows

### Registration

1. Checks for existing user via `prisma.user.findUnique({ where: { email } })`.
2. Creates tenant (name from `companyName`, slugified `subdomain`, default `plan: 'free'`).
3. Hashes password with bcrypt (salt rounds = 10).
4. Creates user seeded as tenant `admin`.
5. Issues JWT and returns a trimmed user payload.

### Login

1. Fetches user + tenant using `include: { tenant: true }`.
2. Validates password with bcrypt compare.
3. Issues JWT mirroring registration payload.

### Auth Middleware

`server/src/middleware/auth.js` exports:
- `authenticate`: extracts bearer token, verifies using `process.env.JWT_SECRET`, hydrates `req.user`. Responds 401 on missing/invalid token.
- `authorize(...roles)`: optional role gate helper (not yet applied to routes).

### Get Current User (`GET /me`)

`authService.getMe` requests Prisma with a nested `select` to keep shape consistent (`id`, `email`, names, role, tenant, etc.). Useful for client bootstrapping.

### Password Reset

1. **Request** (`POST /forgot-password`):
   - If email exists, invalidates active tokens, generates 32-byte hex token, stores with 1-hour expiry.
   - Response is always success to prevent user enumeration.
2. **Verify** (`GET /reset-password/verify?token=...`):
   - Confirms token exists, unused, unexpired.
3. **Reset** (`POST /reset-password`):
   - Validates token again, enforces password length (`>= 8`), hashes new password, updates user, and marks token `usedAt`.

Email dispatch is stubbed out (`emailService.sendPasswordResetEmail`) for now.

### Update Profile

1. `authController.updateProfile` accepts `firstName` and `lastName` from the request body.
2. `authService.updateProfile` persists the changes via `prisma.user.update({ where: { id: req.user.userId }, data: { firstName, lastName } })`.
3. Service wraps Prisma errors and returns `{ success: true, message: 'Profile updated successfully' }`; controller logs the event and forwards the response.

## Environment & Config

- `config.jwt.secret` / `process.env.JWT_SECRET`: signing key (must be consistent across server instances).
- `config.jwt.expire`: controls `expiresIn` for issued tokens (e.g., `1h`).
- Ensure Prisma connection details are configured via `DATABASE_URL`.

## Known Gaps / Next Steps

- Implement logout semantics (token blacklist, short-lived access + refresh tokens, or simply client-side token drop with audit logging).
- Harden profile update validation (e.g., optional fields, stricter input sanitization, audit trail).
- Add role-based guards where necessary using the existing `authorize` helper.
- Integrate real email delivery for password reset notifications.


