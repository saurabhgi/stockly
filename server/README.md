# Inventory Management - Backend

Express.js backend API for the Inventory Management SaaS application.

## Folder Structure

```
server/
├── src/
│   ├── config/                    # Configuration files
│   │   ├── database.js           # Database config
│   │   ├── redis.js              # Redis config
│   │   └── index.js              # Centralized config
│   ├── controllers/               # Route controllers
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── inventoryController.js
│   │   ├── salesController.js
│   │   ├── customerController.js
│   │   └── reportController.js
│   ├── middleware/                # Express middleware
│   │   ├── auth.js               # JWT verification
│   │   ├── tenantContext.js      # Multi-tenant middleware
│   │   ├── errorHandler.js       # Error handling
│   │   ├── validators.js         # Request validation
│   │   └── upload.js             # File upload
│   ├── models/                    # Database models (if using Sequelize)
│   ├── routes/                    # API routes
│   │   ├── index.js
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── inventoryRoutes.js
│   │   ├── salesRoutes.js
│   │   └── customerRoutes.js
│   ├── services/                  # Business logic
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── inventoryService.js
│   │   ├── salesService.js
│   │   ├── emailService.js
│   │   └── paymentService.js
│   ├── database/
│   │   ├── migrations/           # Database migrations
│   │   ├── seeders/              # Seed data
│   │   └── prisma/
│   │       └── schema.prisma     # Prisma schema
│   ├── utils/                     # Utility functions
│   │   ├── logger.js
│   │   ├── jwt.js
│   │   └── helpers.js
│   ├── validators/                # Input validation schemas
│   └── server.js                  # Entry point
├── uploads/                       # Uploaded files
├── .env.example
└── package.json
```

## Setup

```bash
cd server
npm install
# Setup database
npx prisma migrate dev
# Seed database
npm run seed
# Start server
npm run dev
```

## Environment Variables

Create a `.env` file:

```
PORT=5000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/inventory_db"

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Redis
REDIS_URL=redis://localhost:6379

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_password

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
```

