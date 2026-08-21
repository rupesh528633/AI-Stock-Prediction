from fastapi import APIRouter

router = APIRouter()

portfolio = []

@router.get("/")
def get_portfolio():
    return portfolio


@router.post("/add")
def add_stock(stock: dict):
    portfolio.append(stock)
    return {
        "message": "Stock Added",
        "portfolio": portfolio
    }


@router.delete("/{index}")
def delete_stock(index: int):
    if index < len(portfolio):
        portfolio.pop(index)

    return {
        "message": "Deleted",
        "portfolio": portfolio
    }