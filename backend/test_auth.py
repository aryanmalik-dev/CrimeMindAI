from app.services.auth_service import auth_service

token = auth_service.get_access_token()

print(token[:20])
print("Authentication successful.")