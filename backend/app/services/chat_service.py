from app.services.analytics_service import get_summary
from app.services.network_service import get_offender_network
import re


def process_query(query: str):
    query = query.lower()

    # Summary intent
    if "summary" in query or "total cases" in query or "dashboard" in query:
        summary = get_summary()

        return {
            "intent": "summary",
            "response": (
                f"Total Cases: {summary['total_cases']}, "
                f"Total Accused: {summary['total_accused']}, "
                f"Arrest Rate: {summary['arrest_rate']}%, "
                f"Chargesheet Rate: {summary['chargesheet_rate']}%"
            )
        }

    # Offender lookup intent
    if "offender" in query:
        match = re.search(r'\d+', query)

        if match:
            person_id = int(match.group())
            result = get_offender_network(person_id)

            if "error" in result:
                return result

            return {
                "intent": "offender_network",
                "response": (
                    f"Offender {person_id} is linked to "
                    f"{result['total_cases']} cases with "
                    f"{result['co_accused_count']} co-accused connections. "
                    f"Network strength: {result['network_strength']}."
                ),
                "data": result
            }

    # Top crimes
    if "crime" in query:
        summary = get_summary()

        crimes = [
            f"{c['crime']} ({c['count']})"
            for c in summary["top_crimes"]
        ]

        return {
            "intent": "top_crimes",
            "response": "Top crimes: " + ", ".join(crimes)
        }

    # Top districts
    if "district" in query:
        summary = get_summary()

        districts = [
            f"{d['district']} ({d['count']})"
            for d in summary["top_districts"]
        ]

        return {
            "intent": "top_districts",
            "response": "Top districts: " + ", ".join(districts)
        }

    return {
        "intent": "unknown",
        "response": "Sorry, I couldn't understand the query."
    }