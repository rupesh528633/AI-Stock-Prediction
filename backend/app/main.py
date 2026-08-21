from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.stock import router as stock_router
from app.routes.history import router as history_router
from app.routes.predict import router as predict_router
from app.routes.markets import router as markets_router
from app.routes.portfolio import router as portfolio_router
from app.routes.assistant import router as assistant_router

app = FastAPI(
    title="AI Stock Prediction API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # Change to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# Stock API
# -------------------------
app.include_router(
    stock_router,
    prefix="/api/stock",
    tags=["Stock"],
)

# -------------------------
# History API
# -------------------------
app.include_router(
    history_router,
    prefix="/api/history",
    tags=["History"],
)

# -------------------------
# Prediction API
# -------------------------
app.include_router(
    predict_router,
    prefix="/api/predict",
    tags=["Prediction"],
)

# -------------------------
# Markets API
# -------------------------
app.include_router(
    markets_router,
    prefix="/api/markets",
    tags=["Markets"],
)

# -------------------------
# Portfolio API
# -------------------------
app.include_router(
    portfolio_router,
    prefix="/api/portfolio",
    tags=["Portfolio"],
)

# -------------------------
# AI Assistant API
# -------------------------
app.include_router(
    assistant_router,
    prefix="/api/assistant",
    tags=["AI Assistant"],
)

# -------------------------
# Root Endpoint
# -------------------------
@app.get("/")
def root():
    return {
        "message": "🚀 AI Stock Prediction Backend Running",
        "docs": "/docs"
    }