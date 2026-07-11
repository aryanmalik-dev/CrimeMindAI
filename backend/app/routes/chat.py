from fastapi import APIRouter
from fastapi import APIRouter, Request
from app.services.chat_service import process_query


router = APIRouter()

@router.post("/message")
async def chatbot_message(request: Request):
    message = (await request.body()).decode("utf-8")
    return process_query(message)