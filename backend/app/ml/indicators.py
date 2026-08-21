import pandas as pd
import ta


def add_indicators(df: pd.DataFrame) -> pd.DataFrame:
    # Flatten MultiIndex columns if present
    if isinstance(df.columns, pd.MultiIndex):
        df.columns = df.columns.get_level_values(0)

    # Ensure Close is a Series
    close = df["Close"].squeeze()

    # Moving Averages
    df["SMA_20"] = ta.trend.sma_indicator(close, window=20)
    df["EMA_20"] = ta.trend.ema_indicator(close, window=20)

    # RSI
    df["RSI"] = ta.momentum.rsi(close, window=14)

    # MACD
    macd = ta.trend.MACD(close)

    df["MACD"] = macd.macd()
    df["MACD_SIGNAL"] = macd.macd_signal()
    df["MACD_DIFF"] = macd.macd_diff()

    # Bollinger Bands
    bollinger = ta.volatility.BollingerBands(close)

    df["BB_HIGH"] = bollinger.bollinger_hband()
    df["BB_LOW"] = bollinger.bollinger_lband()

    # Returns & Volatility
    df["RETURN"] = close.pct_change()
    df["VOLATILITY"] = df["RETURN"].rolling(20).std()

    df.dropna(inplace=True)

    return df