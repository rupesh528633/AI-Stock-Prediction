import yfinance as yf


def get_stock_data(symbol: str):
    stock = yf.Ticker(symbol)

    info = stock.info

    return {
        "symbol": symbol,
        "company": info.get("longName"),
        "price": info.get("currentPrice"),
        "previousClose": info.get("previousClose"),
        "open": info.get("open"),
        "dayHigh": info.get("dayHigh"),
        "dayLow": info.get("dayLow"),
        "volume": info.get("volume"),
        "currency": info.get("currency"),
        "exchange": info.get("exchange"),
    }