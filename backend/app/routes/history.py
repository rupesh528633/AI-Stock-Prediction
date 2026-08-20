from fastapi import APIRouter
from fastapi.encoders import jsonable_encoder
from app.services.history_service import get_history

router = APIRouter()


@router.get("/history/{symbol}")
def history(symbol: str):
    df = get_history(symbol)

    if df is None:
        return []

    return jsonable_encoder(
        df.tail(100).to_dict(orient="records")
    )