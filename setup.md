# Quick Setup Guide

## Prerequisites
- Node.js 18+ 
- PostgreSQL
- Redis (optional for development)

## 1. Install Dependencies

```bash
# Install client dependencies
cd client
npm install

# Install server dependencies  
cd ../server
npm install
```

## 2. Environment Setup

### Server Environment
Create `server/.env`:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/inventory_db"

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Redis (optional)
REDIS_URL=redis://localhost:6379
```

### Client Environment
Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Inventory Manager
```

## 3. Database Setup

```bash
cd server

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# (Optional) Seed database
npm run seed
```

## 4. Start Development Servers

### Option 1: Manual Start
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend  
cd client
npm run dev
```

### Option 2: Docker
```bash
# Start all services
docker-compose up

# Or in detached mode
docker-compose up -d
```

## 5. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Database**: localhost:5432
- **Redis**: localhost:6379

## 6. Verify Setup

1. Check backend health: http://localhost:5000/health
2. Open frontend: http://localhost:5173
3. Try registering a new account
4. Check database with: `npx prisma studio`

## Troubleshooting

### Common Issues:

1. **Port already in use**: Change ports in .env files
2. **Database connection**: Ensure PostgreSQL is running
3. **CORS errors**: Check CLIENT_URL in server/.env
4. **Module not found**: Delete node_modules and reinstall

### Reset Everything:
```bash
# Clean install
rm -rf client/node_modules server/node_modules
cd client && npm install
cd ../server && npm install
```
