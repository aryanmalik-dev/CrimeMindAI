from fastapi import APIRouter

from app.services.hotspot_service import hotspot_service

router = APIRouter()


@router.get("/")
def hotspots():
    return hotspot_service.get_hotspots()


@router.get("/ranking")
def ranking():
    return hotspot_service.get_district_ranking()


@router.get("/heatmap")
def heatmap():
    return hotspot_service.get_heatmap_points()