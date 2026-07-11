import json
import requests

from app.services.auth_service import auth_service
from dotenv import load_dotenv
import os

load_dotenv()

token = auth_service.get_access_token()

response = requests.post(
    f"https://api.catalyst.zoho.in/quickml/v1/project/{os.getenv('CATALYST_PROJECT_ID')}/glm/chat",
    headers={
        "Authorization": f"Bearer {token}",
        "CATALYST-ORG": os.getenv("CATALYST_ORG_ID"),
        "Content-Type": "application/json",
    },
    json={
        "model": "crm-di-glm47b_30b_it",
        "messages": [
            {
                "role": "user",
                "content": "What is the weather in Bangalore?"
            }
        ],
        "temperature": 0,
        "stream": False,
        "chat_template_kwargs": {
            "enable_thinking": False
        },
        "tools": [
            {
                "type": "function",
                "function": {
                    "name": "get_weather",
                    "description": "Get weather",
                    "parameters": {
                        "type": "object",
                        "properties": {
                            "location": {
                                "type": "string"
                            }
                        },
                        "required": [
                            "location"
                        ]
                    }
                }
            }
        ],
        "tool_choice": "auto"
    },
    timeout=120,
)

print(response.status_code)
print("=" * 80)
print(json.dumps(response.json(), indent=2))