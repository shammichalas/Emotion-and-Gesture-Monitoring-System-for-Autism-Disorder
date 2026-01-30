print("Starting basic test...")
try:
    from flask import Flask
    print("Flask imported.")
    import cv2
    print("CV2 imported.")
    import tensorflow
    print("TensorFlow imported.")
    app = Flask(__name__)
    print("App created.")
    
    if __name__ == '__main__':
        app.run(host='0.0.0.0', port=5001, debug=False)
except Exception as e:
    print(f"Error: {e}")
