"""
CrimeMindAI Conversation Memory

Temporary in-memory storage.
Later this can use Redis or a database.
"""

conversation_memory = {}


def get_context(session_id: str):

    return conversation_memory.get(session_id, {})


def update_context(session_id: str, context: dict):

    conversation_memory[session_id] = context