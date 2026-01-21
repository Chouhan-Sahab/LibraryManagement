@echo off
echo ========================================
echo Library Management System - Complete Setup
echo ========================================
echo.

echo [Step 1/4] Checking Node.js...
where node >nul 2>&1
if errorlevel 1 (
    echo.
    echo ❌ Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

node --version
echo ✅ Node.js found
echo.

echo [Step 2/4] Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ❌ Backend installation failed!
    pause
    exit /b 1
)

echo.
echo [Step 3/4] Initializing Database...
call npm run init-db
if errorlevel 1 (
    echo.
    echo ⚠️  Database initialization failed!
    echo This might be because:
    echo   1. MySQL server is not running
    echo   2. Wrong credentials in backend\.env
    echo.
    echo Try running manually: cd backend ^&^& npm run init-db
    echo Or use MySQL command line (see backend\INITIALIZE_DATABASE.md)
    echo.
    pause
)

cd ..
echo.
echo [Step 4/4] Installing Frontend Dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ❌ Frontend installation failed!
    pause
    exit /b 1
)

cd ..
echo.
echo ========================================
echo ✅ Setup Complete!
echo ========================================
echo.
echo To start the project:
echo.
echo TERMINAL 1 - Backend:
echo   cd backend
echo   npm start
echo.
echo TERMINAL 2 - Frontend:
echo   cd frontend
echo   npm start
echo.
echo Then open: http://localhost:3000
echo.
pause



