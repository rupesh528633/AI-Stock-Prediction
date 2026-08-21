from fastapi import APIRouter
from app.services.history_service import get_history_data

router = APIRouter(tags=["History"])


@router.get("/{symbol}")
def history(symbol: str):
    return get_history_data(symbol)