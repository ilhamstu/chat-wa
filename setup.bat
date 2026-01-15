@echo off
REM WhatsApp Chat System - Setup Script for Windows

echo.
echo 🚀 WhatsApp Chat System Setup
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js version: %NODE_VERSION%
echo ✅ npm version: %NPM_VERSION%
echo.

REM Setup Backend
echo 📦 Setting up Backend...
cd backend

if not exist "node_modules" (
    call npm install
    echo ✅ Backend dependencies installed
) else (
    echo ✅ Backend dependencies already installed
)

if not exist "data" mkdir data

if not exist ".env" (
    copy .env.example .env
    echo ⚠️  Created .env file. Please update with your WhatsApp credentials:
    echo    - WHATSAPP_API_TOKEN
    echo    - WEBHOOK_VERIFY_TOKEN
)

cd ..

REM Setup Frontend
echo.
echo 🎨 Setting up Frontend...
cd frontend

if not exist "node_modules" (
    call npm install
    echo ✅ Frontend dependencies installed
) else (
    echo ✅ Frontend dependencies already installed
)

cd ..

echo.
echo ✅ Setup complete!
echo.
echo To start the application:
echo.
echo Terminal 1 - Backend:
echo   cd backend ^&^& npm run dev
echo.
echo Terminal 2 - Frontend:
echo   cd frontend ^&^& npm run dev
echo.
echo Then open:
echo   http://localhost:5173 (Frontend)
echo   http://localhost:5000 (Backend API)
echo.
pause
