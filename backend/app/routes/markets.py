from fastapi import APIRouter
from app.services.market_service import get_market_data

router = APIRouter()

@router.get("/")
def markets():
    return get_market_data()