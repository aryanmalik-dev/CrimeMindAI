from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.analytics import router as analytics_router
from app.routes.network import router as network_router
from app.routes.chat import router as chat_router
from app.routes.predict import router as predict_router

app = FastAPI(title="CrimeMindAI Backend")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
app.include_router(network_router, prefix="/network", tags=["Network"])
app.include_router(chat_router, prefix="/chatbot", tags=["Chatbot"])
app.include_router(predict_router, prefix="/predict", tags=["Prediction"])
app.include_router(chat_router, prefix="/chatbot", tags=["Chatbot"])


@app.get("/")
def root():
    return {"message": "CrimeMindAI Backend Running"}