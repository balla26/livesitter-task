import React, { useState, useEffect } from 'react';
import VideoPlayer from './VideoPlayer';
import OverlayManager from './OverlayManager';
import StreamControls from './StreamControls';
import './LandingPage.css';

const LandingPage = () => {
  const [overlays, setOverlays] = useState([]);
  const [isStreamActive, setIsStreamActive] = useState(false);
  const [rtspUrl, setRtspUrl] = useState('rtsp://wowzaec2demo.streamlock.net/vod/mp4:BigBuckBunny_115k.mp4');

  const fetchOverlays = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/overlays/');
      if (response.ok) {
        const data = await response.json();
        setOverlays(data);
      }
    } catch (error) {
      console.error('Error fetching overlays:', error);
    }
  };

  const checkStreamStatus = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/stream/status');
      if (response.ok) {
        const data = await response.json();
        console.log('Stream status response:', data);
        setIsStreamActive(data.is_streaming);
      }
    } catch (error) {
      console.error('Error checking stream status:', error);
    }
  };

  useEffect(() => {
    fetchOverlays();
    checkStreamStatus();
    
    // Poll stream status every 5 seconds
    const interval = setInterval(checkStreamStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-page">
      <header className="header">
        <h1>Livesitter - RTSP Livestream Player</h1>
        <p>Watch livestreams with custom overlays</p>
      </header>

      <main className="main-content">
        <div className="video-section">
          <StreamControls
            rtspUrl={rtspUrl}
            setRtspUrl={setRtspUrl}
            isStreamActive={isStreamActive}
            setIsStreamActive={setIsStreamActive}
          />
          
          {isStreamActive ? (
            <div className="video-container">
              <VideoPlayer 
                overlays={overlays}
                isStreamActive={isStreamActive}
              />
            </div>
          ) : (
            <div className="video-placeholder">
              <div className="placeholder-content">
                <div className="placeholder-icon">📹</div>
                <h3>No Stream Active</h3>
                <p>Enter an RTSP URL above and click "Start Stream" to begin watching</p>
              </div>
            </div>
          )}
        </div>

        <div className="overlay-section">
          <OverlayManager
            overlays={overlays}
            onOverlaysChange={fetchOverlays}
          />
        </div>
      </main>
    </div>
  );
};

export default LandingPage;