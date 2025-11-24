# Inventory Management - Frontend

React-based frontend for the Inventory Management SaaS application.

## Folder Structure

```
client/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, fonts, etc.
│   ├── components/        # Reusable UI components
│   │   ├── common/        # Buttons, Inputs, Modals
│   │   ├── layout/        # Header, Sidebar, Footer
│   │   └── forms/         # Form components
│   ├── features/          # Feature-based modules
│   │   ├── auth/          # Authentication
│   │   ├── dashboard/     # Dashboard
│   │   ├── inventory/     # Inventory management
│   │   ├── products/      # Product management
│   │   ├── sales/         # Sales & orders
│   │   ├── customers/     # Customer management
│   │   ├── reports/       # Analytics & reports
│   │   └── settings/      # Settings & configuration
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API services
│   ├── store/             # State management
│   ├── utils/             # Helper functions
│   ├── config/            # Configuration files
│   ├── routes/            # Route definitions
│   ├── App.jsx            # Main App component
│   └── main.jsx           # Entry point
├── .env.example           # Environment variables template
└── package.json
```

## Setup

```bash
cd client
npm install
npm run dev
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Inventory Manager
```

