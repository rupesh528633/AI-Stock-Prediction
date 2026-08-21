import yfinance as yf

SYMBOLS = [
    "RELIANCE.NS",
    "SBIN.NS",
    "TCS.NS",
    "INFY.NS",
    "HDFCBANK.NS",
    "ICICIBANK.NS",
    "ITC.NS",
    "LT.NS",
    "AXISBANK.NS",
    "BHARTIARTL.NS",
]

def get_market_data():
    stocks = []

    for symbol in SYMBOLS:
        try:
            df = yf.download(
                symbol,
                period="5d",
                progress=False,
                auto_adjust=True
            )

            if df.empty or len(df) < 2:
                continue

            current = float(df["Close"].iloc[-1])
            previous = float(df["Close"].iloc[-2])

            change = current - previous
            percent = (change / previous) * 100

            stocks.append({
                "symbol": symbol,
                "price": round(current, 2),
                "change": round(change, 2),
                "percent": round(percent, 2)
            })

        except Exception:
            continue

    gainers = sorted(stocks, key=lambda x: x["percent"], reverse=True)[:5]
    losers = sorted(stocks, key=lambda x: x["percent"])[:5]
    active = sorted(stocks, key=lambda x: abs(x["change"]), reverse=True)[:5]

    return {
        "gainers": gainers,
        "losers": losers,
        "active": active
    }