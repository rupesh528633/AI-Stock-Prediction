import os
import joblib
import numpy as np
import pandas as pd

from sklearn.preprocessing import MinMaxScaler
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout

LOOKBACK = 60

DATA_PATH = "datasets/RELIANCE_NS_processed.csv"
MODEL_DIR = "app/models"
SCALER_DIR = "app/scalers"

os.makedirs(MODEL_DIR, exist_ok=True)
os.makedirs(SCALER_DIR, exist_ok=True)


def create_sequences(data, lookback):
    X = []
    y = []

    for i in range(lookback, len(data)):
        X.append(data[i-lookback:i])
        y.append(data[i])

    return np.array(X), np.array(y)


print("Loading dataset...")

df = pd.read_csv(DATA_PATH)

close = df["Close"].values.reshape(-1, 1)

print("Scaling data...")

scaler = MinMaxScaler()

scaled = scaler.fit_transform(close)

print("Creating sequences...")

X, y = create_sequences(scaled, LOOKBACK)

print("X Shape:", X.shape)
print("y Shape:", y.shape)

print("Building LSTM model...")

model = Sequential([
    LSTM(64, return_sequences=True, input_shape=(LOOKBACK, 1)),
    Dropout(0.2),

    LSTM(64),
    Dropout(0.2),

    Dense(25, activation="relu"),
    Dense(1)
])

model.compile(
    optimizer="adam",
    loss="mse"
)

print("Training...")

history = model.fit(
    X,
    y,
    epochs=20,
    batch_size=32,
    validation_split=0.2,
)

print("Saving model...")

model.save("app/models/lstm_model.keras")

joblib.dump(
    scaler,
    "app/scalers/scaler.save"
)

print("\nTraining Complete!")
print("Model saved -> app/models/lstm_model.keras")
print("Scaler saved -> app/scalers/scaler.save")