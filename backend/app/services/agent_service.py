import json

from app.services.ai_service import ai_service
from app.services.tool_registry import tool_registry


SYSTEM_PROMPT = """
You are CrimeMindAI.

You are an intelligent crime investigation assistant.

Never fabricate facts.

If backend tools are available, ALWAYS use them before answering.

Only answer directly when no backend information is required.
"""


class AgentService:

    def chat(self, query: str):

        messages = [
            {
                "role": "system",
                "content": SYSTEM_PROMPT,
            },
            {
                "role": "user",
                "content": query,
            },
        ]

        response = ai_service.chat(
            messages=messages,
            tools=tool_registry.schemas(),
            tool_choice="auto",
        )

        tool_calls = response.get("tool_calls", [])

        if not tool_calls:
            return {
                "answer": response["response"],
                "tool": None,
                "data": None,
            }

        tool_call = tool_calls[0]

        tool_name = tool_call["function"]["name"]

        arguments = json.loads(
            tool_call["function"]["arguments"]
        )

        result = tool_registry.execute(
            tool_name,
            arguments,
        )

        messages.append(
            {
                "role": "assistant",
                "content": response["response"],
                "tool_calls": tool_calls,
            }
        )

        messages.append(
            {
                "role": "tool",
                "tool_call_id": tool_call["id"],
                "content": json.dumps(
                    result,
                    default=str,
                ),
            }
        )

        final = ai_service.chat(
            messages=messages,
        )

        return {
            "answer": final["response"],
            "tool": tool_name,
            "data": result,
        }


agent_service = AgentService()