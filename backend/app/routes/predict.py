from fastapi import APIRouter
from app.services.predict_service import predict_offender_risk

router = APIRouter()


@router.get("/offender/{person_id}")
def predict_offender(person_id: int):
    return predict_offender_risk(person_id)