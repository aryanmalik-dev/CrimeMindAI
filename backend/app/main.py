from fastapi import FastAPI, Response
from fastapi.middleware.cors import CORSMiddleware
from app.routes.analytics import router as analytics_router
from app.routes.network import router as network_router
from app.routes.chat import router as chat_router
from app.routes.predict import router as predict_router
from app.routes.case import router as case_router
from app.routes.hotspot import router as hotspot_router
from app.routes.profile import router as profile_router
from app.routes.timeline import router as timeline_router
from app.routes.similar_case import router as similar_case_router


app = FastAPI(title="CrimeMindAI Backend")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analytics_router, prefix="/analytics", tags=["Analytics"])
app.include_router(network_router, prefix="/network", tags=["Network"])
app.include_router(chat_router, prefix="/chatbot", tags=["Chatbot"])
app.include_router(predict_router, prefix="/predict", tags=["Prediction"])
app.include_router(case_router,prefix="/cases",tags=["Cases"],)
app.include_router(hotspot_router, prefix="/hotspots", tags=["Hotspots"])
app.include_router(profile_router, prefix="/profiles", tags=["Profiles"])
app.include_router(timeline_router, prefix="/timeline", tags=["Timeline"])
app.include_router(similar_case_router, prefix="/similar-cases", tags=["Similar Cases"])


@app.get("/")
def root():
    return {"message": "CrimeMindAI Backend Running"}



@app.options("/{path:path}")
async def options_handler(path: str):
    response = Response(status_code=200)
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "*"
    return response