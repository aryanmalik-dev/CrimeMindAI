from fastapi import APIRouter

from app.services.profile_service import profile_service

router = APIRouter()


@router.get("/{person_id}")
def profile(person_id: int):
    return profile_service.get_profile(person_id)


@router.get("/repeat/list")
def repeat():
    return profile_service.repeat_offenders()