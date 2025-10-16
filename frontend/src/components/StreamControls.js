import React, { useState } from 'react';
import axios from 'axios';
import './StreamControls.css';

const StreamControls = ({ rtspUrl, setRtspUrl, isStreamActive, setIsStreamActive }) => {
  const [isLoading, setIsLoading] = useState(false);

  const startStream = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/stream/start', {
        rtsp_url: rtspUrl
      });
      
      if (response.status === 200) {
        console.log('Stream started:', response.data);
        // Small delay to ensure backend state is updated
        setTimeout(() => {
          setIsStreamActive(true);
        }, 100);
      }
    } catch (error) {
      console.error('Error starting stream:', error);
      alert('Failed to start stream. Please check the RTSP URL and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const stopStream = async () => {
    setIsLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/stream/stop');
      
      if (response.status === 200) {
        setIsStreamActive(false);
        console.log('Stream stopped:', response.data);
      }
    } catch (error) {
      console.error('Error stopping stream:', error);
      alert('Failed to stop stream.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="stream-controls">
      <div className="url-input-group">
        <label htmlFor="rtsp-url">RTSP URL:</label>
        <input
          id="rtsp-url"
          type="text"
          value={rtspUrl}
          onChange={(e) => setRtspUrl(e.target.value)}
          placeholder="Enter RTSP stream URL"
          disabled={isStreamActive}
          className="rtsp-input"
        />
      </div>
      
      <div className="control-buttons">
        {!isStreamActive ? (
          <button
            onClick={startStream}
            disabled={isLoading || !rtspUrl.trim()}
            className="start-button"
          >
            {isLoading ? 'Starting...' : 'Start Stream'}
          </button>
        ) : (
          <button
            onClick={stopStream}
            disabled={isLoading}
            className="stop-button"
          >
            {isLoading ? 'Stopping...' : 'Stop Stream'}
          </button>
        )}
      </div>
      
      <div className="stream-status">
        <span className={`status-indicator ${isStreamActive ? 'active' : 'inactive'}`}>
          {isStreamActive ? 'LIVE' : 'OFFLINE'}
        </span>
      </div>
    </div>
  );
};

export default StreamControls;