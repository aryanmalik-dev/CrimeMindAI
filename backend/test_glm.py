from app.services.tool_registry import tool_registry

print(
    tool_registry.execute(
        "get_profile",
        {
            "person_id":1246
        }
    )
)