from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.stock import router as stock_router
from app.routes.history import router as history_router
from app.routes.predict import router as predict_router

app = FastAPI(
    title="AI Stock Prediction API",
    version="1.0.0",
    description="Backend for AI-Based Stock Market Prediction using LSTM",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Later change to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(
    stock_router,
    prefix="/api",
    tags=["Stock"],
)

app.include_router(
    history_router,
    prefix="/api",
    tags=["History"],
)

app.include_router(
    predict_router,
    prefix="/api/predict",
    tags=["Prediction"],
)


@app.get("/")
def root():
    return {
        "message": "AI Stock Prediction API is running 🚀",
        "version": "1.0.0",
        "status": "OK",
    }