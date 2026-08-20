import os
import numpy as np
import pandas as pd
import yfinance as yf
import ta

DATASET_DIR = "datasets"


def get_history(symbol: str, period: str = "2y"):
    os.makedirs(DATASET_DIR, exist_ok=True)

    df = yf.download(
        symbol,
        period=period,
        auto_adjust=True,
        progress=False,
    )

    if df.empty:
        return None

    # Flatten MultiIndex columns if needed
    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    close = df["Close"]

    # Technical Indicators
    df["SMA20"] = ta.trend.sma_indicator(close, window=20)
    df["EMA20"] = ta.trend.ema_indicator(close, window=20)
    df["RSI"] = ta.momentum.rsi(close, window=14)
    df["MACD"] = ta.trend.macd(close)

    # Save CSV
    csv_path = os.path.join(
        DATASET_DIR,
        symbol.replace(".", "_") + ".csv"
    )
    df.to_csv(csv_path)

    # Reset index so Date becomes a column
    df = df.reset_index()

    # Replace Infinity with NaN
    df.replace([np.inf, -np.inf], np.nan, inplace=True)

    # Replace NaN with None
    df = df.astype(object).where(pd.notnull(df), None)

    return df