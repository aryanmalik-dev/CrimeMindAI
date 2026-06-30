from fastapi import APIRouter
from pydantic import BaseModel
from app.services.chat_service import process_query

router = APIRouter()


class ChatRequest(BaseModel):
    message: str
    context: dict = {}


@router.post("/message")
def chatbot_message(req: ChatRequest):
    return process_query(req.message)