#!/bin/bash

echo "Starting Inventory Management SaaS Application..."
echo

echo "Installing dependencies..."
echo

echo "Installing client dependencies..."
cd client
npm install
if [ $? -ne 0 ]; then
    echo "Error installing client dependencies"
    exit 1
fi

echo
echo "Installing server dependencies..."
cd ../server
npm install
if [ $? -ne 0 ]; then
    echo "Error installing server dependencies"
    exit 1
fi

echo
echo "Setting up environment files..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Created server/.env from template"
fi

cd ../client
if [ ! -f .env ]; then
    cp .env.example .env
    echo "Created client/.env from template"
fi

echo
echo "Setup complete! Starting development servers..."
echo
echo "Open two terminals and run:"
echo "Terminal 1: cd server && npm run dev"
echo "Terminal 2: cd client && npm run dev"
echo
echo "Or use Docker: docker-compose up"
echo
