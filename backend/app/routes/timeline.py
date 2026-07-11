from fastapi import APIRouter

from app.services.timeline_service import timeline_service

router = APIRouter()


@router.get("/{case_id}")
def timeline(case_id: int):
    return timeline_service.get_case_timeline(case_id)