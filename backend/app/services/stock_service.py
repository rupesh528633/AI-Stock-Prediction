import yfinance as yf


def get_stock_data(symbol: str):
    try:
        stock = yf.Ticker(symbol)

        # Get recent market data
        df = stock.history(period="5d", auto_adjust=True)

        if df.empty:
            return {
                "symbol": symbol,
                "company": symbol,
                "price": None,
                "previousClose": None,
                "open": None,
                "dayHigh": None,
                "dayLow": None,
                "volume": None,
                "currency": "INR",
                "exchange": "NSE",
            }

        latest = df.iloc[-1]

        previous_close = (
            float(df["Close"].iloc[-2])
            if len(df) > 1
            else float(latest["Close"])
        )

        # Get company name
        try:
            company = stock.fast_info.get("longName")
        except Exception:
            company = None

        if not company:
            try:
                company = stock.info.get("longName")
            except Exception:
                company = symbol

        return {
            "symbol": symbol,
            "company": company,
            "price": round(float(latest["Close"]), 2),
            "previousClose": round(previous_close, 2),
            "open": round(float(latest["Open"]), 2),
            "dayHigh": round(float(latest["High"]), 2),
            "dayLow": round(float(latest["Low"]), 2),
            "volume": int(latest["Volume"]),
            "currency": "INR",
            "exchange": "NSE",
        }

    except Exception as e:
        return {
            "symbol": symbol,
            "company": symbol,
            "price": None,
            "previousClose": None,
            "open": None,
            "dayHigh": None,
            "dayLow": None,
            "volume": None,
            "currency": "INR",
            "exchange": "NSE",
            "error": str(e),
        }