from fastapi import APIRouter
from app.services.analytics_service import get_summary

router = APIRouter()

@router.get("/")
def analytics_home():
    return {"message": "Analytics endpoint"}

@router.get("/summary")
def analytics_summary():
    return get_summary()

@router.get("/dashboard")
def analytics_dashboard():
    return get_summary()