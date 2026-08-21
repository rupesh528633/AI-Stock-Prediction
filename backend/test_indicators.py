import yfinance as yf
from app.ml.indicators import add_indicators

df = yf.download(
    "RELIANCE.NS",
    period="1y",
    auto_adjust=True,
    progress=False,
)

df = add_indicators(df)

print(df.columns)
print(df.tail())