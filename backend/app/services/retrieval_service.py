import re

from app.services.analytics_service import get_summary
from app.services.network_service import get_offender_network


DISTRICTS = {
    "mysore",
    "bengaluru",
    "bengaluru urban",
    "mangalore",
    "hubballi",
    "dharwad",
    "belagavi",
    "shivamogga",
    "tumakuru",
    "udupi",
    "kodagu",
    "ballari",
    "kalaburagi",
    "raichur",
    "vijayapura",
}


CRIME_TYPES = {
    "cyber",
    "drug",
    "property",
    "violent",
    "traffic",
    "financial",
    "fraud",
}


def extract_offender(query: str):
    match = re.search(r"offender\s+(\d+)", query.lower())

    if match:
        return int(match.group(1))

    return None


def extract_district(query: str):
    query = query.lower()

    for district in DISTRICTS:
        if district in query:
            return district.title()

    return None


def extract_crime_type(query: str):
    query = query.lower()

    for crime in CRIME_TYPES:
        if crime in query:
            return crime

    return None


def retrieve_context(query: str):

    context = {}

    district = extract_district(query)

    if district:
        context["district"] = district

    crime_type = extract_crime_type(query)

    if crime_type:
        context["crime_type"] = crime_type

    offender = extract_offender(query)

    if offender is not None:
        context["offender"] = get_offender_network(offender)

    if any(word in query.lower() for word in (
        "summary",
        "dashboard",
        "crime",
        "district",
        "hotspot",
    )):
        context["summary"] = get_summary()

    return context