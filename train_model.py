import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout, Input
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, Callback
import os

# --- Configuration ---
IMG_SIZE = 48
BATCH_SIZE = 32
EPOCHS = 3      # Reduced to 3 for quicker verification
TRAIN_DIR = 'data/train'
TEST_DIR = 'data/test'
MODEL_PATH = 'model.keras'

# --- Custom Callback for Windows Progress ---
class BatchLogger(Callback):
    def on_train_begin(self, logs=None):
        print(f"Training started on {28709} images...")

    def on_epoch_begin(self, epoch, logs=None):
        print(f"\n--- Starting Epoch {epoch + 1}/{EPOCHS} ---")

    def on_batch_end(self, batch, logs=None):
        if batch % 50 == 0:  # Print every 50 batches
            acc = logs.get('accuracy', 0)
            loss = logs.get('loss', 0)
            print(f" Processing Batch {batch}... (Loss: {loss:.3f}, Acc: {acc:.3f})")

    def on_epoch_end(self, epoch, logs=None):
        val_acc = logs.get('val_accuracy', 0)
        print(f"Epoch {epoch + 1} Finished. Val Accuracy: {val_acc:.4f}\n")

# --- Data Generators ---
# Disabled augmentation for speed/debugging
train_datagen = ImageDataGenerator(rescale=1./255)
test_datagen = ImageDataGenerator(rescale=1./255)

print("Loading Training Data...")
train_generator = train_datagen.flow_from_directory(
    TRAIN_DIR,
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    color_mode="rgb", 
    class_mode='categorical',
    shuffle=True
)

print("Loading Validation Data...")
validation_generator = test_datagen.flow_from_directory(
    TEST_DIR,
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    color_mode="rgb",
    class_mode='categorical',
    shuffle=False
)

# --- Model Construction ---
base_model = MobileNetV2(
    weights='imagenet', 
    include_top=False, 
    input_shape=(IMG_SIZE, IMG_SIZE, 3)
)
base_model.trainable = False

x = base_model.output
x = GlobalAveragePooling2D()(x)
x = Dense(128, activation='relu')(x)
x = Dropout(0.5)(x)
predictions = Dense(7, activation='softmax')(x)

model = Model(inputs=base_model.input, outputs=predictions)

model.compile(
    optimizer=Adam(learning_rate=0.001),
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# --- Callbacks ---
checkpoint = ModelCheckpoint(MODEL_PATH, monitor='val_accuracy', save_best_only=True, mode='max', verbose=0)
early_stop = EarlyStopping(monitor='val_loss', patience=3, restore_best_weights=True)
batch_logger = BatchLogger()

# --- Training ---
print("Starting Training...")
model.fit(
    train_generator,
    epochs=EPOCHS,
    validation_data=validation_generator,
    callbacks=[checkpoint, early_stop, batch_logger],
    verbose=0 # Completely silent standard output, use custom logger
)

print(f"Training Complete. Model saved to {MODEL_PATH}")
