# Environment Setup Guide

## Required Environment Variables

Create a `.env` file in the server directory with the following variables:

```env
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/inventory_management?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"

# Server Configuration
PORT=3001
NODE_ENV=development

# Email Configuration (for notifications)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# Redis Configuration (for caching)
REDIS_URL="redis://localhost:6379"

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH="./uploads"

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## Database Setup

1. Make sure PostgreSQL is running on your system
2. Create a database named `inventory_management`
3. Update the `DATABASE_URL` in your `.env` file with your actual database credentials
4. Run the following commands:

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Generate Prisma client
npm run db:generate

# Run database migrations
npm run migrate

# Seed the database (optional)
npm run seed
```

## Prisma Commands

The following Prisma commands are now configured with the correct schema path:

- `npm run migrate` - Run database migrations
- `npm run migrate:deploy` - Deploy migrations to production
- `npm run studio` - Open Prisma Studio
- `npm run db:generate` - Generate Prisma client
- `npm run db:reset` - Reset database (development only)
- `npm run seed` - Seed database with sample data
