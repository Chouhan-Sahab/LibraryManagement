#!/bin/bash

echo "========================================"
echo "Library Management System - Setup"
echo "========================================"
echo ""

echo "[1/3] Installing Backend Dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Backend installation failed!"
    exit 1
fi

echo ""
echo "[2/3] Initializing Database..."
npm run init-db
if [ $? -ne 0 ]; then
    echo "Database initialization failed!"
    echo "Please check your MySQL credentials in backend/.env"
    exit 1
fi

cd ..
echo ""
echo "[3/3] Installing Frontend Dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "Frontend installation failed!"
    exit 1
fi

cd ..
echo ""
echo "========================================"
echo "Setup Complete!"
echo "========================================"
echo ""
echo "To start the system:"
echo "  1. Terminal 1: cd backend && npm start"
echo "  2. Terminal 2: cd frontend && npm start"
echo "  3. Open browser: http://localhost:3000"
echo ""






