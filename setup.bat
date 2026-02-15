@echo off
echo Installing Home Service System Dependencies...
echo.

echo Installing Backend Dependencies...
cd backend
call npm install
cd ..

echo.
echo Installing Frontend Dependencies...
cd frontend
call npm install
cd ..

echo.
echo Setup Complete!
echo.
echo To start the application:
echo 1. Start MongoDB
echo 2. Configure backend/.env file
echo 3. Run: start-dev.bat
pause
