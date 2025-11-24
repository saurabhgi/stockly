# Inventory Management SaaS Application

A multi-tenant inventory and sales management system similar to TradeGecko.

## Tech Stack

### Frontend
- React 18
- React Router
- Redux Toolkit / Zustand (State Management)
- TailwindCSS / Material-UI
- Axios
- Chart.js / Recharts

### Backend
- Node.js
- Express.js
- PostgreSQL / MongoDB (Multi-tenant)
- Prisma / Sequelize ORM
- JWT Authentication
- Redis (Session/Cache)

## Project Structure

```
inventory-management-app/
├── client/                 # React Frontend
├── server/                 # Express Backend
├── shared/                 # Shared types/utilities
└── docker-compose.yml     # Docker configuration
```

## Features

- **Multi-tenant Architecture**: Separate data for each organization
- **Inventory Management**: Track products, stock levels, warehouses
- **Sales Management**: Orders, invoices, customers
- **Check-in/Check-out**: Stock movement tracking
- **Dashboard & Analytics**: Real-time insights
- **User Management**: Role-based access control
- **Notifications**: Email/SMS alerts for low stock

## Getting Started

See individual README files in `client/` and `server/` directories for setup instructions.

