from flask import Flask, Response, jsonify
from flask_cors import CORS
from camera import VideoCamera
import time

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Global camera instance
camera = None

def get_camera():
    global camera
    if camera is None:
        camera = VideoCamera()
    return camera

def generate_frames():
    cam = get_camera()
    while True:
        frame = cam.get_frame()
        if frame is None:
            break
        yield (b'--frame\r\n'
               b'Content-Type: image/jpeg\r\n\r\n' + frame + b'\r\n')
        # Limit frame rate to save CPU
        time.sleep(0.03)

@app.route('/video_feed')
def video_feed():
    """Video streaming route. Put this in the src attribute of an img tag."""
    return Response(generate_frames(),
                    mimetype='multipart/x-mixed-replace; boundary=frame')

@app.route('/api/status')
def get_status():
    """API endpoint to get current analysis data."""
    cam = get_camera()
    return jsonify(cam.get_current_status())

if __name__ == '__main__':
    # Run on 0.0.0.0 to be accessible from other devices if needed
    app.run(host='0.0.0.0', port=5000, debug=False)
