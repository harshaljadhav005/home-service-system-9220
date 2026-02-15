@echo off
echo Starting Home Service System...
echo.

start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul
start cmd /k "cd frontend && npm start"

echo.
echo Backend and Frontend servers are starting in separate windows...
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
