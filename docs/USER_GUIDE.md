# Livesitter - RTSP Livestream Player

## Overview
Livesitter is a full-stack application that allows you to watch RTSP livestreams in your browser with custom overlay management. The application converts RTSP streams to HLS format for browser compatibility and provides a user-friendly interface for managing text and image overlays.

## Features
- ✅ RTSP livestream playback with standard video controls
- ✅ Real-time overlay management (text and logos)
- ✅ Positioning and sizing controls for overlays
- ✅ REST API for overlay CRUD operations
- ✅ Responsive web interface

## System Requirements

### Software Dependencies
- **Python 3.8+** with pip
- **Node.js 16+** with npm
- **MongoDB** (local or cloud instance)
- **FFmpeg** (for RTSP to HLS conversion)

### Hardware Requirements
- Minimum 4GB RAM
- Internet connection for streaming
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation Guide

### 1. Clone the Repository
```bash
git clone <repository-url>
cd livesitter-task
```

### 2. Backend Setup

#### Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

#### Configure Environment Variables
Create a `.env` file in the `backend` directory:
```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/livesitter

# Flask Configuration
FLASK_ENV=development
SECRET_KEY=your-secret-key-here

# RTSP Configuration
RTSP_URL=rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4
HLS_OUTPUT_DIR=static/streams
```

#### Install FFmpeg
**Windows:**
1. Download FFmpeg from https://ffmpeg.org/download.html
2. Extract to `C:\ffmpeg`
3. Add `C:\ffmpeg\bin` to your system PATH

**macOS:**
```bash
brew install ffmpeg
```

**Linux:**
```bash
sudo apt update
sudo apt install ffmpeg
```

#### Setup MongoDB
**Option 1: Local Installation**
- Install MongoDB Community Edition
- Start MongoDB service: `mongod`

**Option 2: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/atlas
- Create cluster and get connection string
- Update `MONGODB_URI` in `.env`

### 3. Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### 1. Start MongoDB
Ensure MongoDB is running on your system.

### 2. Start Backend Server
```bash
cd backend
python app.py
```
The backend will be available at: http://localhost:5000

### 3. Start Frontend Development Server
```bash
cd frontend
npm start
```
The frontend will be available at: http://localhost:3000

## Using the Application

### 1. Accessing the Landing Page
Open your browser and navigate to `http://localhost:3000`

### 2. Starting a Livestream

#### Using Default RTSP URL
1. Click the "Start Stream" button to use the default demo stream
2. Wait for the stream to initialize (may take 10-30 seconds)
3. The video player will show "LIVE" status when ready

#### Using Custom RTSP URL
1. Enter your RTSP URL in the input field:
   ```
   rtsp://your-stream-server.com/stream
   ```
2. Click "Start Stream"
3. Monitor the status indicator for connection status

#### Sample RTSP URLs for Testing
- `rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4`
- `rtsp://rtsp.stream/pattern`

### 3. Managing Overlays

#### Creating Text Overlays
1. Click "Add Overlay" in the Overlay Manager panel
2. Fill in the overlay details:
   - **Name**: Descriptive name for your overlay
   - **Type**: Select "Text"
   - **Content**: Enter the text to display
   - **Position**: X and Y coordinates (pixels from top-left)
   - **Size**: Width and height in pixels
   - **Text Color**: Choose text color
   - **Font Size**: Select from available sizes
   - **Font Weight**: Normal or Bold
   - **Opacity**: 0.0 (transparent) to 1.0 (opaque)
3. Click "Create" to add the overlay

#### Creating Image/Logo Overlays
1. Click "Add Overlay"
2. Set Type to "Logo/Image"
3. Enter image URL in the Content field
4. Configure position, size, and opacity
5. Click "Create"

#### Editing Overlays
1. Find the overlay in the "Existing Overlays" list
2. Click "Edit" next to the overlay
3. Modify any properties
4. Click "Update" to save changes

#### Deleting Overlays
1. Click "Delete" next to the overlay
2. Confirm the deletion in the popup

### 4. Video Player Controls
- **Play/Pause**: Click the play button or spacebar
- **Volume**: Use the volume slider or up/down arrow keys
- **Fullscreen**: Click fullscreen button or press F
- **Seek**: Click on the progress bar (if supported by stream)

## API Usage Examples

### Using cURL

#### Create a Text Overlay
```bash
curl -X POST http://localhost:5000/api/overlays/ \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Welcome Message",
    "type": "text",
    "content": "Welcome to our stream!",
    "position": {"x": 50, "y": 50},
    "size": {"width": 300, "height": 60},
    "style": {
      "color": "#ffffff",
      "fontSize": "24px",
      "fontWeight": "bold",
      "opacity": 1
    }
  }'
```

#### Get All Overlays
```bash
curl http://localhost:5000/api/overlays/
```

#### Start Stream with Custom RTSP URL
```bash
curl -X POST http://localhost:5000/api/stream/start \
  -H "Content-Type: application/json" \
  -d '{"rtsp_url": "rtsp://your-stream-url.com/stream"}'
```

### Using JavaScript/Axios

```javascript
// Create overlay
const overlay = await axios.post('http://localhost:5000/api/overlays/', {
  name: 'Logo',
  type: 'logo',
  content: 'https://example.com/logo.png',
  position: { x: 20, y: 20 },
  size: { width: 100, height: 50 },
  style: { opacity: 0.8 }
});

// Start stream
const stream = await axios.post('http://localhost:5000/api/stream/start', {
  rtsp_url: 'rtsp://example.com/stream'
});
```

## Troubleshooting

### Common Issues

#### Stream Won't Start
**Problem**: "Failed to start stream" error
**Solutions**:
1. Verify RTSP URL is accessible
2. Check FFmpeg installation: `ffmpeg -version`
3. Ensure firewall allows outbound RTSP connections
4. Try different RTSP URL for testing

#### Video Player Shows Black Screen
**Problem**: Player loads but no video appears
**Solutions**:
1. Wait 30-60 seconds for HLS segments to generate
2. Check browser console for errors
3. Verify stream status: `GET /api/stream/status`
4. Check backend logs for FFmpeg errors

#### Overlays Not Appearing
**Problem**: Created overlays don't show on video
**Solutions**:
1. Refresh the page to reload overlay data
2. Check overlay position isn't outside video bounds
3. Verify overlay opacity > 0
4. Check browser console for API errors

#### MongoDB Connection Error
**Problem**: "Failed to connect to MongoDB"
**Solutions**:
1. Verify MongoDB is running: `mongod --version`
2. Check connection string in `.env` file
3. Ensure MongoDB port 27017 is not blocked
4. For MongoDB Atlas, verify network access settings

#### CORS Errors
**Problem**: API requests blocked by CORS policy
**Solutions**:
1. Ensure backend is running on port 5000
2. Verify frontend is running on port 3000
3. Check CORS configuration in `app.py`

### Performance Tips
- Use lower resolution streams for better performance
- Limit number of overlays (recommended: < 10)
- Use optimized image formats (WebP, PNG) for logo overlays
- Monitor browser memory usage with multiple streams

### Logs and Debugging
- **Backend logs**: Check terminal where `python app.py` is running
- **Frontend logs**: Check browser developer console (F12)
- **MongoDB logs**: Check MongoDB log files or Atlas logs
- **FFmpeg logs**: Captured in backend terminal output

## Browser Compatibility
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ❌ Internet Explorer (not supported)

## Limitations
- RTSP streams must be accessible from server location
- HLS conversion introduces 10-30 second delay
- Maximum recommended overlay count: 10
- Some RTSP streams may require authentication (not implemented)
- Mobile browser support varies by device

## Support
For technical support or feature requests, please check the project repository or contact the development team.