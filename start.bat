@echo off
REM Start both backend and frontend in development mode

echo.
echo 🚀 Starting WhatsApp Chat System...
echo.

REM Start backend in new window
echo 📦 Starting Backend Server...
start "WhatsApp Chat Backend" cmd /k "cd backend && npm run dev"

REM Wait a moment
timeout /t 3 /nobreak

REM Start frontend in new window
echo 🎨 Starting Frontend Server...
start "WhatsApp Chat Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ✅ Both servers starting...
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
echo.
echo Check the two command windows that opened.
echo Close them to stop the servers.
echo.
pause
