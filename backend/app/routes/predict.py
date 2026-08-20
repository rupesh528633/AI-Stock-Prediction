from fastapi import APIRouter, HTTPException
from app.ml.predict import predict_stock

router = APIRouter()


@router.get("/{symbol}")
def get_prediction(symbol: str):
    try:
        return predict_stock(symbol.upper())
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )