# Livesitter API Documentation

## Base URL
```
http://localhost:5000
```

## API Endpoints

### Overlays Management

#### GET /api/overlays/
Get all overlay settings.

**Response:**
```json
[
  {
    "_id": "string",
    "name": "string",
    "type": "text|logo",
    "content": "string",
    "position": {
      "x": "number",
      "y": "number"
    },
    "size": {
      "width": "number",
      "height": "number"
    },
    "style": {
      "color": "string",
      "fontSize": "string",
      "fontWeight": "string",
      "opacity": "number"
    }
  }
]
```

#### POST /api/overlays/
Create a new overlay setting.

**Request Body:**
```json
{
  "name": "My Overlay",
  "type": "text",
  "content": "Sample Text",
  "position": {
    "x": 100,
    "y": 50
  },
  "size": {
    "width": 200,
    "height": 50
  },
  "style": {
    "color": "#ffffff",
    "fontSize": "16px",
    "fontWeight": "normal",
    "opacity": 1
  }
}
```

**Response:** Created overlay object with `_id`

#### GET /api/overlays/{id}
Get a specific overlay by ID.

**Parameters:**
- `id` (path) - MongoDB ObjectId of the overlay

**Response:** Overlay object

#### PUT /api/overlays/{id}
Update an existing overlay.

**Parameters:**
- `id` (path) - MongoDB ObjectId of the overlay

**Request Body:** Same as POST request

**Response:** Updated overlay object

#### DELETE /api/overlays/{id}
Delete an overlay.

**Parameters:**
- `id` (path) - MongoDB ObjectId of the overlay

**Response:**
```json
{
  "message": "Overlay deleted successfully"
}
```

### Stream Management

#### POST /api/stream/start
Start RTSP to HLS conversion.

**Request Body:**
```json
{
  "rtsp_url": "rtsp://example.com/stream"
}
```

**Response:**
```json
{
  "message": "Stream started successfully",
  "status": "streaming",
  "hls_url": "/api/stream/hls/stream.m3u8",
  "rtsp_url": "rtsp://example.com/stream"
}
```

#### POST /api/stream/stop
Stop the active stream.

**Response:**
```json
{
  "message": "Stream stopped successfully",
  "status": "stopped"
}
```

#### GET /api/stream/status
Get current stream status.

**Response:**
```json
{
  "status": "streaming|stopped",
  "is_streaming": true
}
```

#### GET /api/stream/hls/{filename}
Serve HLS files (.m3u8 playlist and .ts segments).

**Parameters:**
- `filename` (path) - HLS file name

**Response:** HLS file content

## Error Responses

All endpoints may return these error responses:

### 400 Bad Request
```json
{
  "error": "Error description"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error description"
}
```

## Authentication
Currently, no authentication is required for API access.

## CORS
CORS is enabled for `http://localhost:3000` (React frontend).

## Interactive Documentation
Visit `http://localhost:5000/docs/` for interactive Swagger UI documentation when the server is running.