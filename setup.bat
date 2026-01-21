@echo off
echo ========================================
echo Library Management System - Setup
echo ========================================
echo.

echo [1/3] Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo Backend installation failed!
    pause
    exit /b 1
)

echo.
echo [2/3] Initializing Database...
call npm run init-db
if errorlevel 1 (
    echo Database initialization failed!
    echo Please check your MySQL credentials in backend\.env
    pause
    exit /b 1
)

cd ..
echo.
echo [3/3] Installing Frontend Dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

cd ..
echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the system:
echo   1. Open Terminal 1: cd backend ^&^& npm start
echo   2. Open Terminal 2: cd frontend ^&^& npm start
echo   3. Open browser: http://localhost:3000
echo.
pause






