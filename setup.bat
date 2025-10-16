@echo off
echo ===================================
echo Livesitter Setup Script (Windows)
echo ===================================

REM Check FFmpeg installation
echo Checking FFmpeg installation...
ffmpeg -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ FFmpeg is not installed
    echo Please install FFmpeg and add it to your PATH
    echo Download from: https://ffmpeg.org/download.html
    pause
    exit /b 1
)
echo ✅ FFmpeg is installed

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
if not exist "venv" (
    python -m venv venv
    call venv\Scripts\activate.bat
    pip install -r requirements.txt
) else (
    call venv\Scripts\activate.bat
)
echo ✅ Backend dependencies installed

REM Install frontend dependencies
echo Installing frontend dependencies...
cd ..\frontend
if not exist "node_modules" (
    npm install
)
echo ✅ Frontend dependencies installed

REM Create directories
cd ..
if not exist "backend\static\streams" mkdir backend\static\streams

echo.
echo ===================================
echo Setup Complete! 🎉
echo ===================================
echo.
echo To start the application:
echo 1. Terminal 1: cd backend ^&^& venv\Scripts\activate ^&^& python app.py
echo 2. Terminal 2: cd frontend ^&^& npm start
echo.
echo Then visit: http://localhost:3000
echo API Docs: http://localhost:5000/docs/
echo.
pause