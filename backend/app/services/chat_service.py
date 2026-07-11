from app.services.agent_service import agent_service


def process_query(query: str):
    return agent_service.chat(query)