import React, { useEffect, useRef, useState } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';
import '@videojs/http-streaming';
import './VideoPlayer.css';

const VideoPlayer = ({ overlays, isStreamActive }) => {
  const videoRef = useRef(null);
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerInitialized, setPlayerInitialized] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [videoStatus, setVideoStatus] = useState('Initializing...');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Initialize Video.js player
    if (videoRef.current && !playerRef.current) {
      console.log('VideoPlayer: Creating Video.js instance');
      setVideoStatus('Setting up video player...');
      
      playerRef.current = videojs(videoRef.current, {
        controls: true,
        responsive: true,
        fluid: true,
        sources: [],
        preload: 'auto',
        autoplay: false,
        muted: false
      }, () => {
        console.log('VideoPlayer: Player ready');
        setPlayerInitialized(true);
        setVideoStatus('Player ready');
        playerRef.current.controls(true);
      });
    }

    return () => {
      if (playerRef.current) {
        console.log('VideoPlayer: Disposing player');
        playerRef.current.dispose();
        playerRef.current = null;
        setPlayerInitialized(false);
        setVideoStatus('Player disposed');
      }
    };
  }, []);

  useEffect(() => {
    console.log('VideoPlayer: Stream status changed to:', isStreamActive, 'Player initialized:', playerInitialized);
    
    // Update video source when stream becomes active
    if (playerRef.current && !playerRef.current.isDisposed() && isStreamActive) {
      console.log('VideoPlayer: Setting video source for active stream');
      setIsLoading(true);
      setVideoStatus('Loading video stream...');
      setHasError(false);
      
      // Add event listeners for better status updates
      playerRef.current.on('loadstart', () => {
        setVideoStatus('Connecting to stream...');
      });
      
      playerRef.current.on('loadedmetadata', () => {
        setVideoStatus('Stream connected, loading video...');
      });
      
      playerRef.current.on('canplay', () => {
        setVideoStatus('Ready to play');
        setIsLoading(false);
      });
      
      playerRef.current.on('playing', () => {
        setVideoStatus('Playing');
        setIsPlaying(true);
      });
      
      playerRef.current.on('pause', () => {
        setIsPlaying(false);
      });
      
      playerRef.current.on('waiting', () => {
        setVideoStatus('Buffering...');
      });
      
      playerRef.current.on('error', (error) => {
        console.error('Video.js error:', error);
        const player = playerRef.current;
        if (player && player.error()) {
          const err = player.error();
          console.error('Video.js error details:', {
            code: err.code,
            message: err.message,
            mediaError: err
          });
          
          // Try to handle different error types
          if (err.code === 4) { // MEDIA_ERR_SRC_NOT_SUPPORTED
            setVideoStatus('Stream format not supported - checking HLS...');
            // Try to reload after a delay
            setTimeout(() => {
              if (playerRef.current && !playerRef.current.isDisposed() && isStreamActive) {
                console.log('VideoPlayer: Retrying HLS source after error');
                playerRef.current.src({
                  src: 'http://localhost:5000/api/stream/hls/stream.m3u8',
                  type: 'application/x-mpegURL'
                });
              }
            }, 2000);
          } else {
            setHasError(true);
            setVideoStatus(`Video error (${err.code}): ${err.message}`);
          }
        }
        setIsLoading(false);
      });
      
      try {
        // Clear any existing source first (only if player is ready)
        if (playerRef.current && !playerRef.current.isDisposed()) {
          playerRef.current.pause();
          playerRef.current.src([]);
        }
        
        // Set new source with proper waiting logic
        const waitForHLSAndSetSource = (retryCount = 0, maxRetries = 10) => {
          if (retryCount >= maxRetries) {
            console.error('VideoPlayer: Max retries reached, HLS stream not available');
            setHasError(true);
            setVideoStatus('Stream not available - please try again');
            setIsLoading(false);
            return;
          }
          
          if (!playerRef.current || playerRef.current.isDisposed()) {
            return;
          }
          
          console.log(`VideoPlayer: Checking HLS availability (attempt ${retryCount + 1}/${maxRetries})`);
          setVideoStatus(`Waiting for stream to start... (${retryCount + 1}/${maxRetries})`);
          
          const hlsUrl = 'http://localhost:5000/api/stream/hls/stream.m3u8';
          
          fetch(hlsUrl, { 
            method: 'HEAD',
            cache: 'no-cache'
          })
          .then(response => {
            if (response.ok) {
              console.log('VideoPlayer: HLS playlist available, setting source');
              setVideoStatus('Loading stream...');
              playerRef.current.src({
                src: hlsUrl,
                type: 'application/x-mpegURL'
              });
            } else {
              throw new Error(`HTTP ${response.status}`);
            }
          })
          .catch(error => {
            console.log(`VideoPlayer: HLS not ready yet (${error.message}), retrying in 2 seconds...`);
            setTimeout(() => {
              waitForHLSAndSetSource(retryCount + 1, maxRetries);
            }, 2000);
          });
        };
        
        // Start checking for HLS availability after a brief delay
        setTimeout(() => {
          waitForHLSAndSetSource();
        }, 1000);
      } catch (error) {
        console.warn('Failed to set video source:', error);
        setHasError(true);
        setVideoStatus('Failed to load stream');
        setIsLoading(false);
      }
    } else if (playerRef.current && !playerRef.current.isDisposed() && !isStreamActive) {
      setVideoStatus('No stream active');
      setIsLoading(false);
      setHasError(false);
      try {
        // Clear source when stream stops
        playerRef.current.pause();
        playerRef.current.src([]);
      } catch (error) {
        console.warn('Failed to clear video source:', error);
      }
    }
  }, [isStreamActive, playerInitialized]);

  const renderOverlays = () => {
    return overlays.map((overlay) => (
      <div
        key={overlay._id}
        className="video-overlay"
        style={{
          position: 'absolute',
          left: overlay.position.x + 'px',
          top: overlay.position.y + 'px',
          width: overlay.size.width + 'px',
          height: overlay.size.height + 'px',
          zIndex: 10,
          pointerEvents: 'none',
          ...overlay.style
        }}
      >
        {overlay.type === 'text' ? (
          <div
            style={{
              fontSize: overlay.style?.fontSize || '16px',
              color: overlay.style?.color || '#ffffff',
              fontWeight: overlay.style?.fontWeight || 'normal',
              textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {overlay.content}
          </div>
        ) : (
          <img
            src={overlay.content}
            alt={overlay.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              opacity: overlay.style?.opacity || 1
            }}
          />
        )}
      </div>
    ));
  };

  const getStatusColor = () => {
    if (hasError) return '#ff4444';
    if (isLoading) return '#ffa500';
    if (playerInitialized && isStreamActive) return '#4caf50';
    return '#757575';
  };

  const getStatusIcon = () => {
    if (hasError) return '❌';
    if (isLoading) return '⏳';
    if (playerInitialized && isStreamActive && videoStatus === 'Playing') return '▶️';
    if (playerInitialized && isStreamActive) return '✅';
    return '⚪';
  };

  return (
    <div className="enhanced-video-player">
      <div className="video-container">
        <video
          ref={videoRef}
          className="video-js vjs-default-skin"
          controls
          preload="auto"
          width="800"
          height="450"
          data-setup="{}"
        >
          <p className="vjs-no-js">
            To view this video please enable JavaScript, and consider upgrading to a web browser that{' '}
            <a href="https://videojs.com/html5-video-support/" target="_blank" rel="noopener noreferrer">
              supports HTML5 video
            </a>.
          </p>
        </video>
        
        {/* Render overlays on top of video */}
        <div className="overlay-container">
          {renderOverlays()}
        </div>
        
        {/* Loading Overlay */}
        {isLoading && (
          <div className="video-loading-overlay">
            <div className="loading-spinner"></div>
            <p>{videoStatus}</p>
          </div>
        )}
        
        {/* Error Overlay */}
        {hasError && (
          <div className="video-error-overlay">
            <div className="error-icon">⚠️</div>
            <p>Video Loading Failed</p>
            <small>Check your connection and stream settings</small>
          </div>
        )}
      </div>
      
      <div className="video-status-panel">
        <div className="status-row">
          <div className="status-item">
            <span className="status-label">Player:</span>
            <span className="status-value" style={{ color: playerInitialized ? '#4caf50' : '#757575' }}>
              {playerInitialized ? '✅ Ready' : '⚪ Initializing'}
            </span>
          </div>
          
          <div className="status-item">
            <span className="status-label">Stream:</span>
            <span className="status-value" style={{ color: isStreamActive ? '#4caf50' : '#757575' }}>
              {isStreamActive ? '🔴 LIVE' : '⚪ OFFLINE'}
            </span>
          </div>
          
          <div className="status-item">
            <span className="status-label">Status:</span>
            <span className="status-value" style={{ color: getStatusColor() }}>
              {getStatusIcon()} {videoStatus}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;