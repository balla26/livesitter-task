#!/bin/bash

echo "==================================="
echo "Livesitter Setup Script"
echo "==================================="

# Check if MongoDB is running
echo "Checking MongoDB connection..."
if ! mongosh --eval "db.runCommand('ping')" > /dev/null 2>&1; then
    echo "❌ MongoDB is not running or not accessible"
    echo "Please start MongoDB before running this script"
    echo "Local: mongod"
    echo "Atlas: Update MONGODB_URI in backend/.env"
    exit 1
fi
echo "✅ MongoDB is running"

# Check FFmpeg installation
echo "Checking FFmpeg installation..."
if ! command -v ffmpeg &> /dev/null; then
    echo "❌ FFmpeg is not installed"
    echo "Please install FFmpeg:"
    echo "Windows: Download from https://ffmpeg.org and add to PATH"
    echo "macOS: brew install ffmpeg"
    echo "Linux: sudo apt install ffmpeg"
    exit 1
fi
echo "✅ FFmpeg is installed"

# Install backend dependencies
echo "Installing backend dependencies..."
cd backend
if [ ! -d "venv" ]; then
    python -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt
else
    source venv/bin/activate
fi
echo "✅ Backend dependencies installed"

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    npm install
fi
echo "✅ Frontend dependencies installed"

# Create directories
mkdir -p ../backend/static/streams

echo ""
echo "==================================="
echo "Setup Complete! 🎉"
echo "==================================="
echo ""
echo "To start the application:"
echo "1. Terminal 1: cd backend && source venv/bin/activate && python app.py"
echo "2. Terminal 2: cd frontend && npm start"
echo ""
echo "Then visit: http://localhost:3000"
echo "API Docs: http://localhost:5000/docs/"
echo ""