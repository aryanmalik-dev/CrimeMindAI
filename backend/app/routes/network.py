from fastapi import APIRouter
from app.services.network_service import get_offender_network

router = APIRouter()


@router.get("/")
def network_home():
    return {"message": "Network endpoint"}


@router.get("/offender/{person_id}")
def offender_network(person_id: int):
    return get_offender_network(person_id)