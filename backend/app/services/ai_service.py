import os
from typing import Any

import requests
from dotenv import load_dotenv

from app.services.auth_service import auth_service

load_dotenv()


class AIService:

    def __init__(self):
        self.provider = os.getenv("AI_PROVIDER", "mock")
        self.project_id = os.getenv("CATALYST_PROJECT_ID")
        self.org_id = os.getenv("CATALYST_ORG_ID")
        self.model = "crm-di-glm47b_30b_it"

    @property
    def endpoint(self):
        return (
            f"https://api.catalyst.zoho.in/quickml/v1/project/"
            f"{self.project_id}/glm/chat"
        )

    def _headers(self):
        token = auth_service.get_access_token()

        return {
            "Authorization": f"Bearer {token}",
            "CATALYST-ORG": self.org_id,
            "Content-Type": "application/json",
        }

    def chat(
        self,
        messages: list[dict],
        tools: list[dict] | None = None,
        tool_choice: str = "auto",
        temperature: float = 0.2,
        max_tokens: int = 1000,
        enable_thinking: bool = False,
    ) -> dict:

        if self.provider == "mock":
            return {
                "response": "Mock response",
                "tool_calls": []
            }

        payload: dict[str, Any] = {
            "model": self.model,
            "messages": messages,
            "temperature": temperature,
            "max_tokens": max_tokens,
            "stream": False,
            "chat_template_kwargs": {
                "enable_thinking": enable_thinking
            }
        }

        if tools:
            payload["tools"] = tools
            payload["tool_choice"] = tool_choice

        response = requests.post(
            self.endpoint,
            headers=self._headers(),
            json=payload,
            timeout=180,
        )

        print("\n" + "=" * 80)
        print("STATUS:", response.status_code)
        print("REQUEST PAYLOAD:")
        print(payload)
        print("\nRESPONSE:")
        print(response.text)
        print("=" * 80 + "\n")

        if response.status_code != 200:
            raise Exception(
                f"""
        STATUS:
        {response.status_code}

        REQUEST:
        {payload}

        RESPONSE:
        {response.text}
        """
            )

        data = response.json()

        return {
            "response": data.get("response", ""),
            "tool_calls": data.get("tool_calls", []),
            "usage": data.get("usage", {}),
            "model": data.get("model", self.model),
            "created_time": data.get("created_time"),
        }

    def complete(
        self,
        system_prompt: str,
        user_prompt: str,
        **kwargs,
    ):

        return self.chat(
            messages=[
                {
                    "role": "system",
                    "content": system_prompt,
                },
                {
                    "role": "user",
                    "content": user_prompt,
                },
            ],
            **kwargs,
        )

    def generate(
        self,
        prompt: str,
    ) -> str:

        result = self.complete(
            system_prompt=(
                "You are CrimeMindAI. "
                "Answer accurately. "
                "Never fabricate facts."
            ),
            user_prompt=prompt,
        )

        return result["response"]


ai_service = AIService()