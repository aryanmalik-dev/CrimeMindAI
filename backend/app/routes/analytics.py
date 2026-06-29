from fastapi import APIRouter
from services.analytics_service import get_summary

router = APIRouter()


@router.get("/")
def analytics_home():
    return {"message": "Analytics endpoint"}


@router.get("/summary")
def analytics_summary():
    return get_summary()