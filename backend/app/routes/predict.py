from fastapi import APIRouter

router = APIRouter()

@router.get("/")
def predict_home():
    return {"message": "Predict endpoint"}