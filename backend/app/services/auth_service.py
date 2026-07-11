import os
import time

import requests
from dotenv import load_dotenv

load_dotenv()


class AuthService:

    def __init__(self):
        self.client_id = os.getenv("ZOHO_CLIENT_ID")
        self.client_secret = os.getenv("ZOHO_CLIENT_SECRET")
        self.refresh_token = os.getenv("ZOHO_REFRESH_TOKEN")

        self.access_token = None
        self.expires_at = 0

    def get_access_token(self) -> str:

        if self.access_token and time.time() < self.expires_at:
            return self.access_token

        response = requests.post(
            "https://accounts.zoho.in/oauth/v2/token",
            data={
                "refresh_token": self.refresh_token,
                "client_id": self.client_id,
                "client_secret": self.client_secret,
                "grant_type": "refresh_token",
            },
            timeout=30,
        )

        response.raise_for_status()

        data = response.json()

        self.access_token = data["access_token"]
        self.expires_at = time.time() + data["expires_in"] - 60

        return self.access_token


auth_service = AuthService()