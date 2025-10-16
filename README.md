# Livesitter - RTSP Livestream Application

A full-stack web application for streaming RTSP video feeds with custom overlay management capabilities. Built with Python Flask, React, and MongoDB, featuring real-time RTSP to HLS conversion and dynamic overlay management.

## 🌟 Demo

![Livesitter Demo](https://via.placeholder.com/800x400?text=Livesitter+Demo+Screenshot)

**Live Demo**: Enter any RTSP URL and start streaming with custom overlays in seconds!

## 🚀 Features

- **🎥 RTSP Livestream Support**: Stream RTSP video feeds directly in the browser
- **🎨 Custom Overlays**: Add text and logo overlays with precise positioning and styling
- **⚡ Real-time Management**: Create, edit, and delete overlays on-the-fly without stream interruption
- **🔄 Smart Retry System**: Automatic retry logic for robust stream handling
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **🔧 RESTful API**: Complete CRUD operations with Swagger documentation
- **📺 HLS Conversion**: Automatic RTSP to HLS conversion for universal browser compatibility
- **🎛️ Stream Controls**: Play, pause, volume, and fullscreen controls
- **📊 Status Monitoring**: Real-time stream status and health indicators

## 🛠️ Tech Stack

### Backend
- **Python Flask 3.1.2** - Modern web framework with async support
- **MongoDB 7.x** - NoSQL database for overlay storage
- **Flask-PyMongo** - Seamless MongoDB integration
- **Flask-RESTX** - API documentation and validation with Swagger UI
- **FFmpeg** - High-performance RTSP to HLS conversion
- **Flask-CORS** - Cross-origin resource sharing support

### Frontend
- **React 19.2.0** - Modern user interface framework
- **Video.js 8.23.4** - Professional video player with HLS support
- **@videojs/http-streaming** - Advanced HLS streaming capabilities
- **Axios** - Promise-based HTTP client for API calls
- **CSS3 Grid/Flexbox** - Modern responsive styling

### Development Tools
- **Python 3.8+** - Backend runtime
- **Node.js 18+** - Frontend build system
- **npm/yarn** - Package management
- **MongoDB Compass** - Database visualization (optional)

## 📁 Project Structure

```
livesitter-task/
├── backend/
│   ├── app.py                 # Flask application entry point
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment configuration
│   ├── routes/
│   │   ├── overlays.py        # Overlay CRUD endpoints
│   │   └── stream.py          # Stream management endpoints
│   └── static/streams/        # HLS output directory
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LandingPage.js     # Main application page
│   │   │   ├── VideoPlayer.js     # Video player component
│   │   │   ├── StreamControls.js  # Stream control interface
│   │   │   └── OverlayManager.js  # Overlay management UI
│   │   └── App.js             # React app root
│   └── package.json           # Node.js dependencies
├── docs/
│   ├── API_DOCUMENTATION.md   # Complete API reference
│   └── USER_GUIDE.md          # Setup and usage instructions
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites

**Required Software:**
- Python 3.8+ ([Download](https://python.org))
- Node.js 18+ ([Download](https://nodejs.org))
- MongoDB 6.0+ ([Download](https://mongodb.com/try/download/community))
- FFmpeg ([Download](https://ffmpeg.org/download.html))

**System Requirements:**
- Windows 10+, macOS 10.15+, or Linux
- 4GB RAM minimum (8GB recommended)
- 1GB available disk space

### 1. Clone Repository

```bash
git clone https://github.com/your-username/livesitter-task.git
cd livesitter-task
```

### 2. Install Dependencies

**Backend Setup:**
```bash
cd backend
pip install -r requirements.txt
```

**Frontend Setup:**
```bash
cd ../frontend
npm install
# or using yarn
yarn install
```

### 3. Configure Environment

Create `backend/.env` file:
```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/livesitter
SECRET_KEY=your-super-secret-key-change-this-in-production

# Streaming Configuration
RTSP_URL=rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4
HLS_OUTPUT_DIR=static/streams
FFMPEG_PATH=C:\ffmpeg\bin\ffmpeg.exe  # Windows path (adjust for your system)

# Optional: External MongoDB
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/livesitter
```

### 4. Start Services

**Method 1: Manual Start**

Terminal 1 - MongoDB (if local):
```bash
mongod
```

Terminal 2 - Backend:
```bash
cd backend
python app.py
```

Terminal 3 - Frontend:
```bash
cd frontend
npm start
```

**Method 2: Development Script (Recommended)**

```bash
# Create start script (Windows)
# start-dev.bat
@echo off
start "MongoDB" mongod
timeout /t 3
start "Backend" cmd /k "cd backend && python app.py"
timeout /t 3
start "Frontend" cmd /k "cd frontend && npm start"

# Or for Unix/Mac
# start-dev.sh
#!/bin/bash
mongod &
sleep 3
cd backend && python app.py &
sleep 3
cd ../frontend && npm start
```

### 5. Verify Installation

1. **Frontend**: http://localhost:3000
   - Should show Livesitter landing page
   - Default RTSP URL should be pre-filled

2. **Backend API**: http://localhost:5000
   - Should return basic API information

3. **API Documentation**: http://localhost:5000/docs/
   - Interactive Swagger UI for testing API endpoints

4. **Test Stream**: Click "Start Stream" with default URL
   - Should start playing Big Buck Bunny video within 30-60 seconds

## 📖 Usage Guide

### 🎬 Starting Your First Stream

1. **Enter RTSP URL**
   ```
   Example URLs:
   - rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4 (Demo)
   - rtsp://your-camera-ip:554/stream (IP Camera)
   - rtsp://your-streaming-server.com/live/stream (Live Stream)
   ```

2. **Click "Start Stream"**
   - Status will show "Waiting for stream to start..."
   - FFmpeg begins RTSP to HLS conversion
   - Video player appears when ready (~10-60 seconds)

3. **Stream Controls**
   - **Play/Pause**: Click player or spacebar
   - **Volume**: Use slider or arrow keys
   - **Fullscreen**: Click button or press 'F'
   - **Stop Stream**: Click "Stop Stream" button

### 🎨 Managing Overlays

#### Creating Text Overlays
1. Click **"Add Overlay"** in the right panel
2. Configure properties:
   - **Name**: "Welcome Message"
   - **Type**: "Text"
   - **Content**: "Live from Studio A"
   - **Position**: X: 50, Y: 100 (pixels from top-left)
   - **Size**: Width: 300, Height: 60
   - **Style**: 
     - Color: #ffffff (white)
     - Font Size: 24px
     - Font Weight: bold
     - Opacity: 0.9

3. Click **"Create"** - overlay appears immediately on video

#### Creating Logo Overlays
1. Choose **Type**: "Logo/Image"
2. **Content**: Enter image URL or base64 data
3. **Position**: Bottom-right corner (X: 650, Y: 400)
4. **Size**: Width: 120, Height: 80
5. **Style**: Opacity: 0.8 for subtle branding

#### Editing & Deleting
- **Edit**: Click "Edit" button → Modify → "Update"
- **Delete**: Click "Delete" → Confirm removal
- **Real-time**: Changes apply instantly without stream interruption

### 📊 Monitoring Stream Health

**Status Indicators:**
- 🔴 **LIVE** - Stream active and playing
- ⚪ **OFFLINE** - No active stream
- 🟡 **LOADING** - Stream starting/buffering
- 🔶 **ERROR** - Stream failed (check URL/connection)

**Common Status Messages:**
- "Waiting for stream to start... (3/10)" - Normal startup
- "Loading stream..." - HLS segments ready
- "Stream format not supported" - Check RTSP URL
- "Ready to play" - Stream loaded successfully

## 🔗 API Endpoints

### Overlays
- `GET /api/overlays/` - List all overlays
- `POST /api/overlays/` - Create new overlay
- `GET /api/overlays/{id}` - Get specific overlay
- `PUT /api/overlays/{id}` - Update overlay
- `DELETE /api/overlays/{id}` - Delete overlay

### Stream Management
- `POST /api/stream/start` - Start RTSP stream
- `POST /api/stream/stop` - Stop active stream
- `GET /api/stream/status` - Get stream status
- `GET /api/stream/hls/{file}` - Serve HLS files

## 📚 Documentation

- **[Complete User Guide](docs/USER_GUIDE.md)** - Detailed setup and usage instructions
- **[API Documentation](docs/API_DOCUMENTATION.md)** - Complete API reference with examples
- **[Interactive API Docs](http://localhost:5000/docs/)** - Swagger UI (when server is running)

## 🧪 Testing RTSP URLs

### Public Test Streams
```bash
# High Quality Demo (Recommended)
rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4

# Pattern Test Stream  
rtsp://rtsp.stream/pattern

# Alternative Demo Streams
rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_175k.mp4
rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_300k.mp4
```

### Setting Up Your Own RTSP Stream

#### Using OBS Studio (Free)
1. Download [OBS Studio](https://obsproject.com/)
2. Configure streaming settings:
   - **Service**: Custom
   - **Server**: `rtmp://your-server/live`
   - **Output**: RTMP to RTSP converter required

#### Using FFmpeg (Local Testing)
```bash
# Stream webcam to RTSP server
ffmpeg -f dshow -i video="Your Webcam" -c:v libx264 -preset ultrafast -f rtsp rtsp://localhost:8554/test

# Stream video file
ffmpeg -re -i video.mp4 -c copy -f rtsp rtsp://localhost:8554/test
```

#### IP Camera Streams
Most IP cameras provide RTSP URLs like:
```
rtsp://admin:password@192.168.1.100:554/stream1
rtsp://camera-ip/live/ch00_0
```

### Troubleshooting Stream Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| "Stream not starting" | Invalid RTSP URL | Verify URL accessibility |
| "Black screen" | HLS segments not ready | Wait 30-60 seconds |
| "Connection refused" | Network/firewall issue | Check connectivity |
| "Format not supported" | Codec incompatibility | Try different stream |

## 🛠️ Development

### Development Setup

#### Hot Reload Configuration
Both frontend and backend support hot reload for rapid development:

```bash
# Backend with auto-reload
cd backend
export FLASK_DEBUG=1
python app.py

# Frontend with live reload
cd frontend
npm start
```

#### Development Tools
```bash
# API testing with curl
curl -X GET http://localhost:5000/api/overlays/
curl -X POST http://localhost:5000/api/overlays/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","type":"text","content":"Hello",...}'

# MongoDB inspection
mongo livesitter
> db.overlays.find().pretty()
> db.overlays.count()

# FFmpeg testing
ffmpeg -i rtsp://your-url -t 10 test.mp4
```

#### Code Structure
```
backend/
├── app.py              # Flask app initialization
├── routes/
│   ├── overlays.py     # CRUD API endpoints
│   └── stream.py       # Streaming endpoints
└── static/streams/     # HLS output files

frontend/src/
├── components/
│   ├── LandingPage.js      # Main page layout
│   ├── VideoPlayer.js      # Video.js integration
│   ├── StreamControls.js   # Stream management UI
│   └── OverlayManager.js   # Overlay CRUD interface
└── App.js              # React root component
```

### Building for Production

#### Frontend Build
```bash
cd frontend
npm run build
# Optimized build in build/ directory

# Serve static build
npm install -g serve
serve -s build -l 3000
```

#### Backend Production
```bash
cd backend
# Install production WSGI server
pip install gunicorn

# Run with Gunicorn
gunicorn --bind 0.0.0.0:5000 app:app

# Or with multiple workers
gunicorn --workers 4 --bind 0.0.0.0:5000 app:app
```

#### Environment Configuration
```env
# Production .env
FLASK_ENV=production
DEBUG=False
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/livesitter
SECRET_KEY=your-production-secret-key-min-32-chars
```

#### Docker Deployment (Optional)
```dockerfile
# Dockerfile example
FROM python:3.9-alpine
WORKDIR /app
COPY backend/requirements.txt .
RUN pip install -r requirements.txt
COPY backend/ .
EXPOSE 5000
CMD ["gunicorn", "--bind", "0.0.0.0:5000", "app:app"]
```

### Testing

#### Backend API Testing
```bash
# Install testing dependencies
pip install pytest pytest-flask

# Run tests
cd backend
pytest tests/

# Test coverage
pytest --cov=routes tests/
```

#### Frontend Testing
```bash
cd frontend
# Run React tests
npm test

# Run tests with coverage
npm test -- --coverage --watchAll=false
```

#### Integration Testing
```bash
# Test complete flow
# 1. Start services
# 2. Test stream start/stop
# 3. Test overlay CRUD
# 4. Verify video playback
```

## 🔧 Configuration

### Environment Variables

#### Backend Configuration (`backend/.env`)
```env
# Database Settings
MONGODB_URI=mongodb://localhost:27017/livesitter
# Alternative: MongoDB Atlas
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/livesitter

# Security
SECRET_KEY=your-super-secret-key-change-this-in-production-min-32-chars
FLASK_ENV=development  # or 'production'
DEBUG=True  # Set to False in production

# Streaming Configuration
RTSP_URL=rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4
HLS_OUTPUT_DIR=static/streams
FFMPEG_PATH=ffmpeg  # Full path on Windows: C:\ffmpeg\bin\ffmpeg.exe

# Optional: Advanced Settings
HLS_SEGMENT_TIME=4  # Seconds per segment
HLS_LIST_SIZE=6     # Number of segments in playlist
```

#### Frontend Configuration
```javascript
// Optional: Create frontend/.env for custom API URL
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_DEBUG=true  # Enable debug logging
```

### FFmpeg Configuration

The application uses optimized FFmpeg settings for real-time streaming:

```bash
# Video Settings
-c:v libx264          # H.264 codec for compatibility
-preset veryfast      # Encoding speed vs quality
-g 50                 # Keyframe interval
-sc_threshold 0       # Scene change threshold

# Audio Settings  
-c:a aac             # AAC audio codec
-b:a 128k            # Audio bitrate

# HLS Settings
-f hls               # Output format
-hls_time 4          # 4-second segments
-hls_list_size 6     # Keep 6 segments (24 seconds)
-hls_flags delete_segments  # Auto-cleanup old segments
```

#### Custom FFmpeg Configuration
```python
# In routes/stream.py, modify ffmpeg_cmd for custom settings:
ffmpeg_cmd = [
    ffmpeg_path,
    '-i', rtsp_url,
    '-c:v', 'libx264',
    '-preset', 'ultrafast',  # Faster encoding
    '-tune', 'zerolatency',  # Lower latency
    '-b:v', '1000k',         # Video bitrate
    '-maxrate', '1000k',
    '-bufsize', '2000k',
    # ... rest of configuration
]
```

### MongoDB Configuration

#### Local MongoDB
```bash
# Default configuration (no authentication)
MONGODB_URI=mongodb://localhost:27017/livesitter

# With authentication
MONGODB_URI=mongodb://username:password@localhost:27017/livesitter

# Custom port
MONGODB_URI=mongodb://localhost:27018/livesitter
```

#### MongoDB Atlas (Cloud)
```bash
# Replace with your cluster details
MONGODB_URI=mongodb+srv://username:password@cluster0.abcdef.mongodb.net/livesitter?retryWrites=true&w=majority
```

#### Database Schema
```javascript
// Overlays Collection
{
  "_id": ObjectId("..."),
  "name": "Welcome Message",
  "type": "text",  // or "logo"
  "content": "Welcome to our stream!",
  "position": {
    "x": 50,
    "y": 100
  },
  "size": {
    "width": 300,
    "height": 60
  },
  "style": {
    "color": "#ffffff",
    "fontSize": "24px",
    "fontWeight": "bold",
    "opacity": 0.9
  }
}
```

### Security Configuration

#### Production Security
```env
# Strong secret key (use python secrets.token_hex(32))
SECRET_KEY=your-32-byte-random-hex-string

# Disable debug in production
DEBUG=False
FLASK_ENV=production

# Secure MongoDB connection
MONGODB_URI=mongodb+srv://user:secure-password@cluster.mongodb.net/livesitter

# Optional: Enable HTTPS
SSL_CERT_PATH=/path/to/cert.pem
SSL_KEY_PATH=/path/to/key.pem
```

#### CORS Configuration
```python
# In app.py, customize CORS for production
CORS(app, origins=[
    "http://localhost:3000",      # Development
    "https://your-domain.com",    # Production
])
```

## 🚨 Troubleshooting

### Installation Issues

#### FFmpeg Not Found
**Windows:**
```bash
# Download from https://ffmpeg.org/download.html
# Extract to C:\ffmpeg\
# Add C:\ffmpeg\bin to system PATH
# Or set FFMPEG_PATH in .env
```

**macOS:**
```bash
# Using Homebrew
brew install ffmpeg

# Using MacPorts
sudo port install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install ffmpeg
```

#### MongoDB Connection Issues
```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# For connection string issues, verify:
# - MongoDB is running on correct port (27017)
# - Database name is correct
# - Network connectivity for remote MongoDB
```

#### Node.js/Python Version Issues
```bash
# Check versions
node --version  # Should be 18+
python --version  # Should be 3.8+

# Update Node.js using nvm (recommended)
nvm install 18
nvm use 18

# Update Python using pyenv or system package manager
```

### Runtime Issues

#### Stream Won't Start
1. **Check RTSP URL accessibility:**
   ```bash
   # Test with VLC Media Player
   vlc rtsp://your-stream-url
   
   # Test with FFmpeg directly
   ffmpeg -i rtsp://your-stream-url -t 10 test.mp4
   ```

2. **Verify FFmpeg installation:**
   ```bash
   ffmpeg -version
   # Should show version info, not "command not found"
   ```

3. **Check firewall/network:**
   - RTSP uses port 554 (TCP/UDP)
   - Ensure outbound connections allowed
   - Corporate firewalls may block RTSP

#### Video Player Shows Black Screen
1. **Wait for HLS generation** (30-60 seconds normal)
2. **Check browser console** for JavaScript errors
3. **Verify HLS files created:**
   ```bash
   # Check backend/static/streams/ directory
   ls -la backend/static/streams/
   # Should see stream.m3u8 and .ts files
   ```

#### Overlays Not Appearing
1. **Check overlay position** - may be outside video bounds
2. **Verify opacity** - should be > 0
3. **Clear browser cache** and refresh
4. **Check API responses** in browser dev tools

#### Performance Issues
1. **Reduce video quality** - use lower bitrate RTSP streams
2. **Limit overlays** - too many can impact performance
3. **Close other applications** using camera/network
4. **Check system resources** - RAM, CPU usage

### API/Database Issues

#### MongoDB Errors
```bash
# Check MongoDB logs
sudo tail -f /var/log/mongodb/mongod.log

# Test connection
mongo --eval "db.adminCommand('ismaster')"

# Reset database (if needed)
mongo livesitter --eval "db.dropDatabase()"
```

#### CORS Issues
- Ensure backend CORS is configured for http://localhost:3000
- Check browser dev tools for CORS errors
- Verify API endpoints are accessible

#### Port Conflicts
```bash
# Check port usage
netstat -an | grep :3000  # Frontend
netstat -an | grep :5000  # Backend
netstat -an | grep :27017 # MongoDB

# Kill processes using ports
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

### Getting Help

1. **Check logs** in browser console and terminal output
2. **Review documentation** in `docs/` folder
3. **Test with known-good RTSP URLs** first
4. **Isolate the issue** - test backend API separately
5. **Create minimal reproduction** - simplest case that fails

**Debug Mode:**
```bash
# Enable verbose logging
export FLASK_DEBUG=1  # Backend
export REACT_APP_DEBUG=1  # Frontend
```

## 📄 License

This project is developed for educational and demonstration purposes. 

### Usage Rights
- ✅ Free to use for learning and development
- ✅ Modify and adapt for your projects
- ✅ Use in commercial applications
- ⚠️ Ensure you have proper rights to use RTSP streams
- ⚠️ Respect streaming source terms of service

### Third-Party Components
- **Video.js**: Apache License 2.0
- **React**: MIT License
- **Flask**: BSD License
- **MongoDB**: Server Side Public License

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Development Workflow
1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/your-username/livesitter-task.git`
3. **Create** feature branch: `git checkout -b feature/amazing-feature`
4. **Make** your changes
5. **Test** thoroughly (see Testing section)
6. **Commit** with clear messages: `git commit -m "Add amazing feature"`
7. **Push** to your fork: `git push origin feature/amazing-feature`
8. **Create** Pull Request with detailed description

### Contribution Guidelines
- **Code Style**: Follow PEP 8 (Python) and Prettier (JavaScript)
- **Documentation**: Update README and docs for new features
- **Testing**: Include tests for new functionality
- **Performance**: Consider impact on streaming performance
- **Security**: Follow security best practices

### Areas for Contribution
- 🎨 **UI/UX Improvements**: Better overlay design tools
- ⚡ **Performance**: Optimize streaming and rendering
- 🔒 **Security**: Authentication and authorization
- 📱 **Mobile**: Improved mobile experience
- 🔌 **Integrations**: Support for more streaming services
- 🧪 **Testing**: Automated testing suite
- 📚 **Documentation**: More tutorials and examples

## 📞 Support

### Getting Help

1. **📖 Documentation First**
   - [Complete User Guide](docs/USER_GUIDE.md)
   - [API Documentation](docs/API_DOCUMENTATION.md)
   - [Interactive API Docs](http://localhost:5000/docs/) (when running)

2. **🔍 Search Issues**
   - Check existing [GitHub Issues](https://github.com/your-username/livesitter-task/issues)
   - Search for similar problems and solutions

3. **💬 Community Support**
   - Create [New Issue](https://github.com/your-username/livesitter-task/issues/new)
   - Use appropriate issue template
   - Include system info, logs, and reproduction steps

4. **🐛 Bug Reports**
   ```
   **Environment:**
   - OS: Windows 10 / macOS 12 / Ubuntu 20.04
   - Python: 3.9.2
   - Node.js: 18.12.0
   - Browser: Chrome 108 / Firefox 107
   
   **Steps to Reproduce:**
   1. Start application
   2. Enter RTSP URL: rtsp://...
   3. Click Start Stream
   4. Observe error
   
   **Expected Behavior:**
   Stream should start playing
   
   **Actual Behavior:**
   Error message: "Stream not supported"
   
   **Logs:**
   [Include relevant console/terminal output]
   ```

### Professional Support

For commercial use or priority support:
- 📧 Email: support@livesitter.dev
- 💼 Enterprise solutions available
- 🔧 Custom development and integration

---

## 🌟 Acknowledgments

Special thanks to:
- **Wowza** for providing public RTSP test streams
- **Video.js** team for excellent video player
- **FFmpeg** project for powerful streaming tools
- **React** and **Flask** communities
- All contributors and testers

---

<div align="center">

**⭐ Star this repository if it helped you! ⭐**

Made with ❤️ for the streaming community

[🚀 Live Demo](#) | [📚 Documentation](docs/) | [🐛 Report Bug](issues) | [💡 Request Feature](issues)

</div>