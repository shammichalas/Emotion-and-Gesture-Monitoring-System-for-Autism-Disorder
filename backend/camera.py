import cv2
import mediapipe as mp
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import load_model
import os
import math

class VideoCamera(object):
    def __init__(self):
        self.video = cv2.VideoCapture(0)
        if not self.video.isOpened():
            print("ERROR: Could not open video source 0.")
        else:
            print("SUCCESS: Video source 0 opened.")

        # --- 1. Face Detection (Mesh) ---
        self.mp_face_mesh = mp.solutions.face_mesh
        self.face_mesh = self.mp_face_mesh.FaceMesh(
            max_num_faces=1,
            refine_landmarks=True,
            min_detection_confidence=0.5,
            min_tracking_confidence=0.5
        )
        
        # --- 2. Hand Gesture Detection ---
        self.mp_hands = mp.solutions.hands
        self.hands = self.mp_hands.Hands(min_detection_confidence=0.5, min_tracking_confidence=0.5)
        self.mp_drawing = mp.solutions.drawing_utils
        self.drawing_styles = mp.solutions.drawing_styles

        # --- 3. Load Professional Model ---
        self.emotion_labels = ['Angry', 'Disgust', 'Fear', 'Happy', 'Sad', 'Surprise', 'Neutral'] # FER-2013 labels alphabetized? No, usually standard.
        # Standard FER-2013 order: 0:Angry, 1:Disgust, 2:Fear, 3:Happy, 4:Sad, 5:Surprise, 6:Neutral
        # BUT ImageFlowFromDirectory sorts ALPHABETICALLY:
        # Angry, Disgust, Fear, Happy, Neutral, Sad, Surprise (Wait, check data folder)
        # data/train: angry, disgust, fear, happy, neutral, sad, surprise
        self.emotion_labels = ['Angry', 'Disgust', 'Fear', 'Happy', 'Neutral', 'Sad', 'Surprise']
        
        self.model = self.load_emotion_model()
        
        # State
        self.current_emotion = "Neutral"
        self.current_gesture = "None"
        self.current_behavior = "Normal"
        self.current_probs = {label: 0.0 for label in self.emotion_labels}

    def load_emotion_model(self):
        try:
            # Try root path (if running from project root)
            path_root = 'model.keras'
            if os.path.exists(path_root):
                print(f"Loading Professional Model: {path_root}")
                return load_model(path_root)
            
            # Try new Keras format first (relative)
            path = '../model.keras' 
            if os.path.exists(path):
                print(f"Loading Professional Model: {path}")
                return load_model(path)
            
            # Fallback to old path
            path_h5 = 'model.h5'
            if os.path.exists(path_h5):
                 return load_model(path_h5)
                 
        except Exception as e:
            print(f"Error loading model: {e}")
        return None

    def get_frame(self):
        success, image = self.video.read()
        if not success:
            # Placeholder
            placeholder = np.zeros((480, 640, 3), dtype=np.uint8)
            cv2.putText(placeholder, "Camera Disconnected", (180, 240), cv2.FONT_HERSHEY_SIMPLEX, 1, (255, 255, 255), 2)
            ret, jpeg = cv2.imencode('.jpg', placeholder)
            return jpeg.tobytes()
            
        processed = self.process_frame(image)
        ret, jpeg = cv2.imencode('.jpg', processed)
        return jpeg.tobytes()

    def process_frame(self, image):
        # Flip
        image = cv2.flip(image, 1)
        
        # Pre-process for drawing
        image.flags.writeable = False
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        
        # --- FACE MESH & EMOTION ---
        results_mesh = self.face_mesh.process(image_rgb)
        
        # Default Logic (Heuristic fallback)
        detected_emotion = "Neutral"
        
        # Restore writeable
        image.flags.writeable = True

        if results_mesh.multi_face_landmarks:
            for face_landmarks in results_mesh.multi_face_landmarks:
                # --- DRAWING REMOVED PER USER REQUEST ---
                # The face mesh calculation still happens (for cropping), but we don't draw it.

                # --- 3A. PROFESSIONAL MODEL PREDICTION ---
                if self.model:
                    try:
                        # Extract Face Crop based on landmarks
                        h, w, c = image.shape
                        xs = [lm.x for lm in face_landmarks.landmark]
                        ys = [lm.y for lm in face_landmarks.landmark]
                        
                        x1, y1 = int(min(xs) * w), int(min(ys) * h)
                        x2, y2 = int(max(xs) * w), int(max(ys) * h)
                        
                        # Padding
                        pad = 20
                        x1 = max(0, x1 - pad)
                        y1 = max(0, y1 - pad)
                        x2 = min(w, x2 + pad)
                        y2 = min(h, y2 + pad)
                        
                        face_roi = image[y1:y2, x1:x2]
                        if face_roi.size > 0:
                            # Preprocess: Resize to 48x48 (Model input)
                            # Convert to RGB (Model trained on 'color_mode="rgb"')
                            # Note: Image is BGR usually in OpenCV, but we want to match training
                            # Training script calls 'flow_from_directory' with default "rgb"
                            # cv2.resize expects (width, height)
                            
                            roi_rgb = cv2.cvtColor(face_roi, cv2.COLOR_BGR2RGB)
                            roi_resized = cv2.resize(roi_rgb, (48, 48))
                            
                            # Normalize 0-1 (Train script used rescale=1./255)
                            roi_norm = roi_resized.astype('float32') / 255.0
                            roi_batch = np.expand_dims(roi_norm, axis=0) # (1, 48, 48, 3)
                            
                            preds = self.model.predict(roi_batch, verbose=0)
                            idx = np.argmax(preds[0])
                            detected_emotion = self.emotion_labels[idx]
                            
                            # Store probabilities
                            self.current_probs = {self.emotion_labels[i]: float(preds[0][i]) for i in range(len(self.emotion_labels))}
                            
                    except Exception as e:
                        print(f"Prediction Error: {e}")

                # --- 3B. HEURISTIC FALLBACK (If no model loaded) ---
                if not self.model:
                    detected_emotion = self.heuristic_emotion(face_landmarks, image.shape)

        self.current_emotion = detected_emotion

        # --- HANDS ---
        results_hands = self.hands.process(image_rgb)
        self.current_gesture = "None"
        
        if results_hands.multi_hand_landmarks:
            for hand_landmarks in results_hands.multi_hand_landmarks:
                self.mp_drawing.draw_landmarks(image, hand_landmarks, self.mp_hands.HAND_CONNECTIONS)
                
                wrist = hand_landmarks.landmark[0]
                index_tip = hand_landmarks.landmark[8]
                thumb_tip = hand_landmarks.landmark[4]
                
                # Wave
                if index_tip.y < wrist.y:
                    self.current_gesture = "Waving / Hand Up"
                
                # Cover Face
                if results_mesh.multi_face_landmarks:
                    face_center = results_mesh.multi_face_landmarks[0].landmark[1]
                    dist = math.hypot(index_tip.x - face_center.x, index_tip.y - face_center.y)
                    if dist < 0.15:
                        self.current_gesture = "Covering Face"

        self.update_behavior_status()
        return image

    def heuristic_emotion(self, landmarks, shape):
        # Same geometry logic as before for fallback
        h, w, c = shape
        def get_pt(idx):
            lm = landmarks.landmark[idx]
            return int(lm.x * w), int(lm.y * h)

        top_lip = get_pt(13)
        bottom_lip = get_pt(14)
        left_corner = get_pt(61)
        right_corner = get_pt(291)
        
        mouth_open = math.hypot(top_lip[0]-bottom_lip[0], top_lip[1]-bottom_lip[1])
        mouth_width = math.hypot(left_corner[0]-right_corner[0], left_corner[1]-right_corner[1])
        ratio = mouth_open / (mouth_width + 1e-6)
        
        if ratio > 0.35: return "Surprise"
        
        # Smile
        center_y = landmarks.landmark[14].y
        left_y = landmarks.landmark[61].y
        right_y = landmarks.landmark[291].y
        if (center_y - left_y > 0.02) and (center_y - right_y > 0.02):
            return "Happy"
            
        return "Neutral"

    def update_behavior_status(self):
        if self.current_gesture == "Covering Face":
            self.current_behavior = "Distress (Sensory Overload)"
        elif self.current_emotion == "Happy" and "Waving" in self.current_gesture:
            self.current_behavior = "Socially Engaging"
        elif self.current_emotion == "Surprise":
             self.current_behavior = "Startled / Interested"
        elif self.current_emotion == "Angry":
             self.current_behavior = "Aggressive Potentially"
        elif self.current_emotion == "Fear":
             self.current_behavior = "Anxiety / Fear"
        else:
            self.current_behavior = "Observing"
            
    def get_current_status(self):
        return {
            "emotion": self.current_emotion,
            "gesture": self.current_gesture,
            "behavior": self.current_behavior,
            "probs": self.current_probs
        }
