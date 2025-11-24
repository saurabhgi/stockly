# Password Reset Feature - MVP Implementation Guide

## Overview

This document outlines the minimal implementation steps for the password reset feature in the multi-tenant inventory management system. Uses a separate `PasswordResetToken` table for better data separation.

## Database Schema

### Prisma Schema Changes

Add the following model to `schema.prisma`:

```prisma
model PasswordResetToken {
  id        String   @id @default(uuid())
  userId    String
  token     String   @unique
  expiresAt DateTime
  usedAt    DateTime?  // null = unused/valid, DateTime = used/invalid
  createdAt DateTime @default(now())
  
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([token])
  @@index([userId])
}
```

Update the `User` model to include the relation:

```prisma
model User {
  id            String    @id @default(uuid())
  tenantId      String
  email         String    @unique
  password      String
  firstName     String
  lastName      String
  role          String    @default("user")
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  
  tenant        Tenant    @relation(fields: [tenantId], references: [id], onDelete: Cascade)
  orders        Order[]
  inventoryMovements InventoryMovement[]
  passwordResetTokens PasswordResetToken[]
  
  @@index([tenantId])
}
```

### Migration Steps

1. Update Prisma schema with PasswordResetToken model and User relation
2. Run migration: `npm run migrate`
3. Regenerate Prisma client: `npm run db:generate`

## Implementation Steps

### Phase 1: Database Setup

#### Step 1.1: Update Schema
- Add PasswordResetToken model with required fields
- Add passwordResetTokens relation to User model
- Add indexes on token and userId

#### Step 1.2: Run Migration
- Create and apply database migration
- Verify table creation

### Phase 2: Email Service

#### Step 2.1: Create Email Service
- Create `server/src/services/emailService.js`
- Configure Nodemailer with SMTP settings from config
- Create function to send password reset email
- Email should contain reset link: `{CLIENT_URL}/reset-password?token={token}`

#### Step 2.2: Email Template
- Plain text email is sufficient for MVP
- Include reset link and expiration notice
- Keep message simple and clear

### Phase 3: Backend Service Layer

#### Step 3.1: Request Password Reset
- Create `requestPasswordReset(email)` in authService
- Find user by email
- Generate secure random token (32 bytes, base64 URL-safe)
- Mark any existing unused tokens for this user as used:
  - Find all tokens where `userId = user.id AND usedAt IS NULL`
  - Update them: `usedAt = current timestamp`
  - This invalidates old tokens while preserving history
- Create new PasswordResetToken record:
  - `userId = user.id`
  - `token = generated token`
  - `expiresAt = now() + 1 hour`
  - `usedAt = NULL` (token is unused/valid)
- Send email with reset link
- Return generic success (don't reveal if email exists)

#### Step 3.2: Reset Password
- Create `resetPassword(token, newPassword)` in authService
- Find PasswordResetToken by token (include user relation)
- Validate token:
  - Token exists
  - `usedAt IS NULL` (token is unused)
  - `expiresAt > now()` (token is not expired)
- Validate password (minimum 8 characters)
- Hash new password with bcrypt
- Update user password
- Mark token as used: `usedAt = current timestamp`
- Return success

**Note:** When validating token, check `usedAt IS NULL` to ensure token hasn't been used. If a newer token was created (Step 3.1), older unused tokens are already marked with `usedAt = timestamp`, so they won't pass validation.

### Phase 4: Backend Controllers

#### Step 4.1: Forgot Password Controller
- Implement `forgotPassword` handler
- Validate email from request body
- Call authService.requestPasswordReset
- Return generic success message
- Handle errors

#### Step 4.2: Reset Password Controller
- Implement `resetPassword` handler
- Validate token and password from request body
- Call authService.resetPassword
- Return success message
- Handle errors (invalid/expired/used token, weak password)

### Phase 5: Backend Routes

#### Step 5.1: Verify Routes
- Ensure `/forgot-password` route exists (POST, public)
- Ensure `/reset-password` route exists (POST, public)
- Connect routes to controllers

#### Step 5.2: Verify Reset Link (Pre‑Check, Recommended)
- Add `GET /reset-password/verify?token={token}` (public)
- Purpose: allow the UI to pre‑validate the token before showing the reset form
- Responses:
  - 200 OK if token is valid (unused and unexpired)
  - 400/410 with generic error if invalid/expired (avoid account enumeration)
- Security:
  - Use constant‑time token comparison
  - Rate‑limit per IP and per token
  - Do NOT reveal whether the email/user exists

### Phase 6: Frontend Service

#### Step 6.1: API Methods
- Add `requestPasswordReset(email)` to authService
- Add `resetPassword(token, password)` to authService
- Handle API responses and errors

### Phase 7: Frontend Pages

#### Step 7.1: Forgot Password Page
- Create `ForgotPassword.jsx`
- Email input field
- Submit button
- Success/error messages
- Link to login page

#### Step 7.2: Reset Password Page
- Create `ResetPassword.jsx`
- Extract token from URL query parameter
- Password input field
- Confirm password input field
- Submit button
- Success/error messages
- Redirect to login on success

#### Step 7.3: Add Routes
- Add `/forgot-password` route
- Add `/reset-password` route
- Link from login page to forgot password

#### Step 7.4: Verify Link on Page Load (Recommended)
- On `ResetPassword` page mount, call `GET /reset-password/verify?token=...`
- If 200, show the reset form; otherwise show an error with an option to request a new link

## Security (MVP Minimum)

### Token Security
- Generate tokens using crypto.randomBytes(32)
- Set expiration to 1 hour
- Mark tokens as used after reset
- Validate token before processing

### Password Security
- Minimum 8 characters
- Hash with bcrypt (same as registration)
- Validate on backend

### Information Disclosure
- Return generic success for forgot-password (don't reveal email existence)
- Clear error messages for reset-password

### Optional: Reset Session Exchange (Beyond MVP)
- Instead of using the original token in `POST /reset-password`, exchange it at `GET /reset-password/verify` for a short‑lived, single‑purpose reset session (HttpOnly cookie or one‑time bearer, TTL 5–15 minutes)
- Benefits: reduces replay risk from URLs/logs and narrows scope if intercepted

## Tenant Isolation

### Automatic Isolation
- Token belongs to user via userId
- User belongs to tenant via tenantId
- Tenant isolation is automatic - no explicit validation needed
- When finding token, include user relation to ensure tenant context

## Error Handling

### Backend Errors
- Invalid token: "Invalid or expired reset link"
- Expired token: "Reset link has expired"
- Used token: "Reset link has already been used"
- Weak password: "Password must be at least 8 characters"
- Email not found: Return generic success (security)

### Frontend Errors
- Display user-friendly error messages
- Handle network errors
- Handle validation errors

## Testing (MVP Minimum)

### Essential Tests
- Request reset with valid email → email sent
- Request reset with invalid email → generic success (security)
- Reset with valid token → password updated
- Reset with expired token → error
- Reset with used token → error
- Reset with invalid token → error
- Tenant isolation → users from different tenants can't access each other's tokens

## MVP Scope

### Included
- Separate PasswordResetToken table
- Token generation and storage
- Email sending via SMTP
- Token expiration (1 hour)
- One-time use tokens
- Token history tracking (all tokens preserved, old unused tokens marked as used when new token created)
- Basic password validation (8 characters minimum)
- Tenant isolation
- Basic error handling

### Excluded (Future)
- Rate limiting
- Password complexity requirements
- Password history
- Account lockout
- Advanced audit logging
- IP tracking
- CAPTCHA
- Session invalidation
- Email template customization
- Token cleanup job

## Implementation Checklist

### Backend
- [ ] Add PasswordResetToken model to schema
- [ ] Add relation to User model
- [ ] Run migration
- [ ] Create email service
- [ ] Implement requestPasswordReset service method
- [ ] Implement resetPassword service method
- [ ] Update forgotPassword controller
- [ ] Update resetPassword controller
- [ ] Verify routes are public and connected
- [ ] Add `GET /reset-password/verify` route and controller

### Frontend
- [ ] Create ForgotPassword page
- [ ] Create ResetPassword page
- [ ] Add API service methods
- [ ] Add routes
- [ ] Add link from login to forgot password
- [ ] Verify token on ResetPassword page load via `/reset-password/verify`

### Testing
- [ ] Test request reset flow
- [ ] Test reset password flow
- [ ] Test token expiration
- [ ] Test token reuse prevention
- [ ] Test tenant isolation
- [ ] Test error scenarios
- [ ] Test verify endpoint (valid, expired, used, invalid token)

## Environment Variables

Ensure these are set:
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP server port
- `SMTP_USER` - SMTP username
- `SMTP_PASS` - SMTP password
- `CLIENT_URL` - Frontend URL for reset links

## Success Criteria

### Functional
- Users can request password reset
- Users receive reset email
- Users can reset password with token
- Tokens expire after 1 hour
- Tokens are single-use
- Tenant isolation maintained

### Technical
- PasswordResetToken table created
- Email service configured
- Reset flow works end-to-end
- Errors handled appropriately
- Security best practices followed

## Token History Tracking

### Strategy
- **Don't delete tokens** - all tokens are preserved for history/audit
- When creating a new reset token, mark all previous unused tokens as "used" (set usedAt to now)
- This invalidates old tokens while preserving complete history
- You can query all tokens for a user to see reset request history

### Benefits
- Complete audit trail of password reset requests
- Can track how often users request resets
- Can identify suspicious patterns
- All tokens remain in database for analysis

### Implementation Note
- **usedAt column**: 
  - `null` = token is unused and valid (if not expired)
  - `DateTime value` = token is used/invalid
- When validating a token, check: `usedAt is null AND expiresAt > now()`
- When creating a new token, mark old unused tokens: `usedAt = now()` (sets DateTime value)
- When reset is successful, mark token: `usedAt = now()` (sets DateTime value)
- Only tokens with `usedAt = null` are considered valid (along with expiration check)

---

**Version:** 1.0 (MVP)
**Strategy:** Separate Table
**Status:** Planning Phase

