from fastapi import APIRouter

from app.services.case_service import case_service

router = APIRouter()


@router.get("/{case_id}")
def get_case(case_id: int):
    return case_service.get_case(case_id)


@router.get("/{case_id}/summary")
def get_case_summary(case_id: int):
    return case_service.get_case_summary(case_id)