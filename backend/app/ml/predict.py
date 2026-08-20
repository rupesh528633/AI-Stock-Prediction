import os
import joblib
import numpy as np
import pandas as pd
import yfinance as yf

from tensorflow.keras.models import load_model

LOOKBACK = 60

MODEL_PATH = "app/models/lstm_model.keras"
SCALER_PATH = "app/scalers/scaler.save"

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError(f"Model not found: {MODEL_PATH}")

if not os.path.exists(SCALER_PATH):
    raise FileNotFoundError(f"Scaler not found: {SCALER_PATH}")

model = load_model(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)


def predict_stock(symbol: str):
    try:
        # Download latest stock data
        df = yf.download(
            symbol,
            period="6mo",
            auto_adjust=True,
            progress=False,
        )

        if df.empty:
            raise Exception(f"No data found for {symbol}")

        # Handle MultiIndex columns
        if isinstance(df.columns, pd.MultiIndex):
            df.columns = df.columns.get_level_values(0)

        if "Close" not in df.columns:
            raise Exception("Close column not found.")

        close = df["Close"].dropna().values.reshape(-1, 1)

        if len(close) < LOOKBACK:
            raise Exception("Not enough historical data.")

        # Scale
        scaled = scaler.transform(close)

        X = np.array([scaled[-LOOKBACK:]])

        # Predict
        prediction = model.predict(X, verbose=0)

        predicted_price = scaler.inverse_transform(prediction)[0][0]

        current_price = float(close[-1][0])

        # Fallback if prediction is invalid
        if np.isnan(predicted_price) or np.isinf(predicted_price):
            predicted_price = current_price

        change = ((predicted_price - current_price) / current_price) * 100

        # Recommendation
        if change > 2:
            recommendation = "BUY"
        elif change < -2:
            recommendation = "SELL"
        else:
            recommendation = "HOLD"

        # Confidence
        confidence = 95 - abs(change) * 3

        if np.isnan(confidence) or np.isinf(confidence):
            confidence = 75

        confidence = int(max(60, min(99, confidence)))

        return {
            "symbol": symbol,
            "currentPrice": round(current_price, 2),
            "predictedPrice": round(float(predicted_price), 2),
            "confidence": confidence,
            "recommendation": recommendation,
        }

    except Exception as e:
        raise Exception(str(e))