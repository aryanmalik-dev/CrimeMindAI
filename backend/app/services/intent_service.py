import re

from app.services.retrieval_service import (
    extract_crime_type,
    extract_district,
    extract_offender,
)


INTENT_PATTERNS = {
    "summary": [
        "summary",
        "dashboard",
        "overview",
        "statistics",
    ],
    "hotspot_analysis": [
        "hotspot",
        "hotspots",
        "cluster",
        "high crime",
    ],
    "crime_analysis": [
        "crime",
        "crimes",
    ],
    "offender_profile": [
        "offender",
        "criminal",
        "suspect",
    ],
    "district_analysis": [
        "district",
        "region",
        "city",
    ],
    "forecast": [
        "predict",
        "forecast",
        "future",
        "next",
    ],
    "network_analysis": [
        "network",
        "association",
        "connections",
        "gang",
    ],
}


def detect_intent(query: str) -> dict:
    query = query.lower()

    intent = "general"

    for name, patterns in INTENT_PATTERNS.items():
        if any(pattern in query for pattern in patterns):
            intent = name
            break

    return {
        "intent": intent,
        "district": extract_district(query),
        "crime_type": extract_crime_type(query),
        "offender_id": extract_offender(query),
        "confidence": 1.0,
        "raw_query": query,
    }