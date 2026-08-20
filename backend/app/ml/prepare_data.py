import os
import yfinance as yf
import pandas as pd
import ta

DATASET_DIR = "datasets"
os.makedirs(DATASET_DIR, exist_ok=True)


def prepare_stock_data(symbol: str = "RELIANCE.NS", period: str = "5y"):
    print(f"Downloading {symbol}...")

    # Download stock data
    df = yf.download(
        symbol,
        period=period,
        auto_adjust=True,
        progress=False,
    )

    if df.empty:
        raise Exception("No stock data found.")

    # Handle MultiIndex columns (new yfinance versions)
    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    close = df["Close"]

    # Technical Indicators
    df["SMA20"] = ta.trend.sma_indicator(close, window=20)
    df["EMA20"] = ta.trend.ema_indicator(close, window=20)
    df["RSI"] = ta.momentum.rsi(close, window=14)
    df["MACD"] = ta.trend.macd(close)

    # Remove missing rows created by indicators
    df = df.dropna()

    # Save dataset
    filename = symbol.replace(".", "_") + "_processed.csv"
    filepath = os.path.join(DATASET_DIR, filename)

    df.to_csv(filepath)

    print(f"\nDataset saved to:")
    print(filepath)

    print("\nDataset Shape:", df.shape)

    print("\nColumns:")
    print(df.columns.tolist())

    print("\nFirst 5 Rows:")
    print(df.head())

    return df


if __name__ == "__main__":
    prepare_stock_data("RELIANCE.NS")