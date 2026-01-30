import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
import numpy as np

print("--- DEBUGGING TRAINING ---")
print("1. Creating Dummy Data (Batch of 32 images)...")
# Create fake data to test model speed without disk I/O
X_dummy = np.random.rand(32, 48, 48, 3).astype(np.float32)
y_dummy = np.random.rand(32, 7).astype(np.float32)

print("2. Building Model...")
base_model = MobileNetV2(weights='imagenet', include_top=False, input_shape=(48, 48, 3))
x = base_model.output
x = GlobalAveragePooling2D()(x)
predictions = Dense(7, activation='softmax')(x)
model = Model(inputs=base_model.input, outputs=predictions)

model.compile(optimizer=Adam(learning_rate=0.001), loss='categorical_crossentropy', metrics=['accuracy'])

print("3. Attempting 1 Epoch of Training on Dummy Data...")
model.fit(X_dummy, y_dummy, epochs=1, verbose=1)

print("--- SUCCESS: MOCK TRAINING FINISHED ---")
print("If you see this, the model CAN train. The real training is likely just slow because of the large dataset (28,000 images) on CPU.")
