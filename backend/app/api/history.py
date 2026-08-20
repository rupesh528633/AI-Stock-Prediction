from fastapi import APIRouter
from app.services.history_service import get_history

router = APIRouter(
    prefix="/api/history",
    tags=["History"]
)


@router.get("/{symbol}")
def history(symbol: str):
    df = get_history(symbol)

    if df is None:
        return {
            "error": "No data found"
        }

    return df.tail(100).to_dict(orient="records")