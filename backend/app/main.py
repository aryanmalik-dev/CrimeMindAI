from fastapi import FastAPI
from routes.analytics import router as analytics_router
from routes.network import router as network_router
from routes.chat import router as chat_router
from routes.predict import router as predict_router

app = FastAPI(title="CrimeMindAI Backend")

app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
app.include_router(network_router, prefix="/network", tags=["Network"])
app.include_router(chat_router, prefix="/chat", tags=["Chat"])
app.include_router(predict_router, prefix="/predict", tags=["Prediction"])


@app.get("/")
def root():
    return {"message": "CrimeMindAI Backend Running"}