from fastapi import APIRouter

from app.services.similar_case_service import similar_case_service

router = APIRouter()


@router.get("/{case_id}")
def similar(case_id: int):
    return similar_case_service.find_similar(case_id)