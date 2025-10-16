from flask import request, jsonify, Response, send_file
from flask_restx import Namespace, Resource, fields
import subprocess
import os
import threading
import time
from dotenv import load_dotenv

load_dotenv()

def create_stream_api():
    stream_api = Namespace('stream', description='Stream management operations')

    # Global variables for stream management
    streaming_process = None
    is_streaming = False

    @stream_api.route('/test')
    class StreamTest(Resource):
        @stream_api.doc('test_stream')
        def post(self):
            """Start test pattern stream (for debugging)"""
            nonlocal streaming_process, is_streaming
            
            try:
                if is_streaming:
                    return {'message': 'Stream is already running', 'status': 'streaming'}, 200
                
                # Create output directory with absolute path
                output_dir = os.path.abspath(os.getenv('HLS_OUTPUT_DIR', 'static/streams'))
                os.makedirs(output_dir, exist_ok=True)
                
                # Check if FFmpeg is available
                ffmpeg_path = os.getenv('FFMPEG_PATH', 'C:\\ffmpeg\\bin\\ffmpeg.exe')
                output_playlist = os.path.join(output_dir, 'stream.m3u8')
                
                # Test pattern command
                test_pattern_cmd = [
                    ffmpeg_path,
                    '-f', 'lavfi',
                    '-i', 'testsrc2=duration=3600:size=640x480:rate=30',
                    '-f', 'lavfi', 
                    '-i', 'sine=frequency=1000:duration=3600',
                    '-c:v', 'libx264',
                    '-c:a', 'aac',
                    '-preset', 'veryfast',
                    '-g', '50',
                    '-f', 'hls',
                    '-hls_time', '4',
                    '-hls_list_size', '6',
                    '-hls_flags', 'delete_segments',
                    '-hls_segment_filename', os.path.join(output_dir, 'segment_%03d.ts'),
                    output_playlist
                ]
                
                print(f"Starting test pattern: {' '.join(test_pattern_cmd)}")
                print(f"Output directory: {output_dir}")
                print(f"Output playlist: {output_playlist}")
                
                streaming_process = subprocess.Popen(test_pattern_cmd, 
                                                   stdout=subprocess.PIPE, 
                                                   stderr=subprocess.PIPE,
                                                   text=True,
                                                   cwd=os.path.dirname(output_dir))
                is_streaming = True
                
                import time
                time.sleep(5)  # Give more time for initial segments
                
                # Check if the process is still running and files are created
                if streaming_process.poll() is not None:
                    stdout, stderr = streaming_process.communicate()
                    print(f"FFmpeg process failed: {stderr}")
                    return {'error': f'FFmpeg failed: {stderr}'}, 500
                
                # Check if files are created
                if not os.path.exists(output_playlist):
                    print(f"Output playlist not found at: {output_playlist}")
                    return {'error': f'HLS playlist not created at {output_playlist}'}, 500
                
                return {
                    'message': 'Test pattern started successfully',
                    'status': 'streaming',
                    'hls_url': f'/api/stream/hls/test.m3u8',
                    'rtsp_url': 'test_pattern',
                    'note': 'FFmpeg test pattern with color bars and audio tone'
                }, 200
                
            except Exception as e:
                return {'error': f'Failed to start test stream: {str(e)}'}, 500

    @stream_api.route('/start')
    class StreamStart(Resource):
        @stream_api.doc('start_stream')
        def post(self):
            """Start RTSP to HLS conversion"""
            nonlocal streaming_process, is_streaming
            
            try:
                data = request.get_json() or {}
                rtsp_url = data.get('rtsp_url', os.getenv('RTSP_URL'))
                
                if not rtsp_url:
                    return {'error': 'RTSP URL is required'}, 400
                
                if is_streaming:
                    return {'message': 'Stream is already running', 'status': 'streaming'}, 200
                
                # Create output directory
                output_dir = os.getenv('HLS_OUTPUT_DIR', 'static/streams')
                os.makedirs(output_dir, exist_ok=True)
                
                # Check if FFmpeg is available
                ffmpeg_path = os.getenv('FFMPEG_PATH', 'C:\\ffmpeg\\bin\\ffmpeg.exe')
                
                try:
                    # Test if FFmpeg is accessible
                    test_process = subprocess.run([ffmpeg_path, '-version'], 
                                                capture_output=True, text=True, timeout=5)
                    if test_process.returncode != 0:
                        raise Exception("FFmpeg not found or not working")
                    
                    print(f"FFmpeg found, starting stream conversion from: {rtsp_url}")
                    
                    # FFmpeg is available, start actual conversion
                    output_playlist = os.path.join(output_dir, 'stream.m3u8')
                    
                    # FFmpeg command for test pattern (if RTSP fails, we'll use this)
                    test_pattern_cmd = [
                        ffmpeg_path,
                        '-f', 'lavfi',
                        '-i', 'testsrc2=duration=3600:size=640x480:rate=30',
                        '-f', 'lavfi', 
                        '-i', 'sine=frequency=1000:duration=3600',
                        '-c:v', 'libx264',
                        '-c:a', 'aac',
                        '-preset', 'veryfast',
                        '-g', '50',
                        '-f', 'hls',
                        '-hls_time', '4',
                        '-hls_list_size', '6',
                        '-hls_flags', 'delete_segments',
                        '-hls_segment_filename', os.path.join(output_dir, 'segment_%03d.ts'),
                        output_playlist
                    ]
                    
                    # Try RTSP first, fall back to test pattern
                    ffmpeg_cmd = [
                        ffmpeg_path,
                        '-i', rtsp_url,
                        '-c:v', 'libx264',
                        '-c:a', 'aac',
                        '-preset', 'veryfast',
                        '-g', '50',
                        '-sc_threshold', '0',
                        '-f', 'hls',
                        '-hls_time', '4',
                        '-hls_list_size', '6',
                        '-hls_flags', 'delete_segments',
                        '-hls_segment_filename', os.path.join(output_dir, 'segment_%03d.ts'),
                        output_playlist
                    ]
                    
                    print(f"Starting FFmpeg with RTSP: {' '.join(ffmpeg_cmd)}")
                    
                    # Start FFmpeg process
                    streaming_process = subprocess.Popen(ffmpeg_cmd, 
                                                       stdout=subprocess.PIPE, 
                                                       stderr=subprocess.PIPE,
                                                       text=True)
                    is_streaming = True
                    
                    # Check if process started successfully
                    import time
                    time.sleep(5)  # Give FFmpeg more time to connect to RTSP
                    
                    if streaming_process.poll() is not None:
                        # RTSP failed, try test pattern
                        stdout, stderr = streaming_process.communicate()
                        print(f"RTSP failed: {stderr}")
                        print("Falling back to test pattern...")
                        
                        streaming_process = subprocess.Popen(test_pattern_cmd, 
                                                           stdout=subprocess.PIPE, 
                                                           stderr=subprocess.PIPE,
                                                           text=True)
                        time.sleep(3)  # Give test pattern time to start
                        
                        if streaming_process.poll() is not None:
                            stdout, stderr = streaming_process.communicate()
                            raise Exception(f"FFmpeg test pattern also failed: {stderr}")
                        
                        return {
                            'message': 'Stream started with test pattern (RTSP unavailable)',
                            'status': 'streaming',
                            'hls_url': f'/api/stream/hls/stream.m3u8',
                            'rtsp_url': 'test_pattern',
                            'note': 'Using FFmpeg test pattern instead of RTSP'
                        }, 200
                    else:
                        print("FFmpeg process appears to be running, waiting for HLS files...")
                        # Wait a bit more for HLS files to be generated
                        time.sleep(3)
                        return {
                            'message': 'Stream started successfully with FFmpeg',
                            'status': 'streaming',
                            'hls_url': f'/api/stream/hls/stream.m3u8',
                            'rtsp_url': rtsp_url,
                            'note': 'FFmpeg is converting RTSP to HLS'
                        }, 200
                    
                    return {
                        'message': 'Stream started successfully with FFmpeg',
                        'status': 'streaming',
                        'hls_url': f'/api/stream/hls/stream.m3u8',
                        'rtsp_url': rtsp_url,
                        'note': 'FFmpeg is converting RTSP to HLS'
                    }, 200
                    
                except Exception as e:
                    print(f"FFmpeg error: {str(e)}")
                    # Fall back to demo mode if FFmpeg fails
                    is_streaming = True
                    
                    return {
                        'message': f'Stream started in demo mode (FFmpeg error: {str(e)})',
                        'status': 'streaming',
                        'hls_url': f'/api/stream/hls/stream.m3u8',
                        'rtsp_url': rtsp_url,
                        'note': 'FFmpeg not available, running in demo mode'
                    }, 200
                
            except Exception as e:
                return {'error': f'Failed to start stream: {str(e)}'}, 500

    @stream_api.route('/stop')
    class StreamStop(Resource):
        @stream_api.doc('stop_stream')
        def post(self):
            """Stop RTSP to HLS conversion"""
            nonlocal streaming_process, is_streaming
            
            try:
                if not is_streaming:
                    return {'message': 'No active stream to stop', 'status': 'stopped'}, 200
                
                if streaming_process:
                    streaming_process.terminate()
                    streaming_process.wait(timeout=5)
                    streaming_process = None
                
                is_streaming = False
                
                return {
                    'message': 'Stream stopped successfully',
                    'status': 'stopped'
                }, 200
                
            except Exception as e:
                return {'error': f'Failed to stop stream: {str(e)}'}, 500

    @stream_api.route('/status')
    class StreamStatus(Resource):
        @stream_api.doc('get_stream_status')
        def get(self):
            """Get current stream status"""
            nonlocal streaming_process, is_streaming
            
            # Check if process is still running
            if streaming_process and streaming_process.poll() is not None:
                is_streaming = False
                streaming_process = None
            
            return {
                'status': 'streaming' if is_streaming else 'stopped',
                'is_streaming': is_streaming
            }, 200

    @stream_api.route('/hls/<path:filename>')
    class StreamHLS(Resource):
        @stream_api.doc('serve_hls')
        def get(self, filename):
            """Serve HLS files"""
            try:
                output_dir = os.path.abspath(os.getenv('HLS_OUTPUT_DIR', 'static/streams'))
                file_path = os.path.join(output_dir, filename)
                
                print(f"Serving HLS file: {file_path}")
                
                if not os.path.exists(file_path):
                    print(f"File not found: {file_path}")
                    return {'error': f'File not found: {file_path} - FFmpeg required for HLS generation'}, 404
                
                # Determine content type
                if filename.endswith('.m3u8'):
                    content_type = 'application/vnd.apple.mpegurl'
                elif filename.endswith('.ts'):
                    content_type = 'video/mp2t'
                else:
                    content_type = 'application/octet-stream'
                
                # Send file with proper headers
                response = send_file(file_path, mimetype=content_type)
                response.headers['Access-Control-Allow-Origin'] = 'http://localhost:3000'
                response.headers['Cache-Control'] = 'no-cache'
                return response
                
            except Exception as e:
                return {'error': f'Failed to serve file: {str(e)}'}, 500

    return stream_api