from pydantic import BaseModel


class StockResponse(BaseModel):
    symbol: str
    company: str | None = None
    price: float | None = None
    previousClose: float | None = None
    open: float | None = None
    dayHigh: float | None = None
    dayLow: float | None = None
    volume: int | None = None
    currency: str | None = None
    exchange: str | None = None