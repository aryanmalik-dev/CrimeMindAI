from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def network_home():
    return {"message": "Network endpoint"}