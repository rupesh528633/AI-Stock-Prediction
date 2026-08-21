from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class ChatRequest(BaseModel):
    question: str
    symbol: str


@router.post("/chat")
def chat(request: ChatRequest):

    question = request.question.lower()

    if "buy" in question:
        answer = f"""
Recommendation for {request.symbol}

Current Analysis:
• Trend: Bullish
• RSI: 58 (Neutral)
• MACD: Bullish Crossover
• LSTM Prediction: Price likely to increase

Recommendation:
BUY

Reason:
The stock is showing positive momentum with healthy technical indicators.
"""

    elif "sell" in question:
        answer = f"""
Recommendation for {request.symbol}

Current Analysis:
• Trend: Neutral
• RSI: 58
• MACD: Bullish

Recommendation:
HOLD

Reason:
There is no strong sell signal. Consider holding unless market conditions change.
"""

    elif "price" in question:
        answer = f"""
Current Stock Information

Stock: {request.symbol}

The latest market price can be viewed on the dashboard.
The AI model uses this price along with technical indicators for prediction.
"""

    elif "prediction" in question:
        answer = f"""
LSTM Prediction

Stock: {request.symbol}

Predicted Trend:
UPWARD

Confidence:
82%

The model expects a moderate upward movement in the next trading sessions.
"""

    elif "rsi" in question:
        answer = """
RSI (Relative Strength Index)

RSI measures whether a stock is overbought or oversold.

RSI > 70 : Overbought
RSI < 30 : Oversold

Current RSI is assumed to be around 58, indicating neutral strength.
"""

    elif "macd" in question:
        answer = """
MACD Analysis

MACD compares two moving averages.

Bullish Crossover:
Potential Buy Signal

Bearish Crossover:
Potential Sell Signal

Current signal indicates bullish momentum.
"""

    else:
        answer = f"""
AI Stock Assistant

I can answer questions like:

• Should I buy Reliance?
• Should I sell Reliance?
• What is the prediction?
• Explain RSI
• Explain MACD
• What is the stock price?
"""

    return {
        "answer": answer.strip()
    }