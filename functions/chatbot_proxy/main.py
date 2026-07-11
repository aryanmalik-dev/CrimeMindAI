import logging
import re
from flask import Request, jsonify, make_response
import zcatalyst_sdk

# --- Mock data from analytics service ---
def get_summary():
    return {
        "total_cases": 10000,
        "total_accused": 24876,
        "total_arrests": 17795,
        "total_chargesheets": 5567,
        "arrest_rate": 71.53,
        "chargesheet_rate": 55.67,
        "top_crimes": [
            {"crime": "Drug Crimes", "count": 2602},
            {"crime": "Cyber Crimes", "count": 2497},
            {"crime": "Crimes Against Body", "count": 2488},
            {"crime": "Property Crimes", "count": 2413},
        ],
        "top_districts": [
            {"district": "Kodagu", "count": 535},
            {"district": "Belagavi", "count": 526},
            {"district": "Udupi", "count": 526},
            {"district": "Bengaluru Urban", "count": 519},
            {"district": "Kalaburagi", "count": 514},
        ]
    }


def process_query(query: str):
    query = query.lower()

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

    if "crime" in query:
        summary = get_summary()
        crimes = [f"{c['crime']} ({c['count']})" for c in summary["top_crimes"]]
        return {
            "intent": "top_crimes",
            "response": "Top crimes: " + ", ".join(crimes)
        }

    if "district" in query:
        summary = get_summary()
        districts = [f"{d['district']} ({d['count']})" for d in summary["top_districts"]]
        return {
            "intent": "top_districts",
            "response": "Top districts: " + ", ".join(districts)
        }

    return {
        "intent": "unknown",
        "response": "Sorry, I couldn't understand the query."
    }


def handler(request: Request):
    app = zcatalyst_sdk.initialize()
    logger = logging.getLogger()

    try:
        # Handle CORS preflight
        if request.method == "OPTIONS":
            response = make_response("", 200)
            response.headers["Access-Control-Allow-Origin"] = "*"
            response.headers["Access-Control-Allow-Methods"] = "POST, OPTIONS"
            response.headers["Access-Control-Allow-Headers"] = "Content-Type"
            return response

        # Handle chatbot POST
        if request.method == "POST":
            data = request.get_json(silent=True) or {}
            message = data.get("message", "")

            result = process_query(message)

            response = jsonify(result)
            response.headers["Access-Control-Allow-Origin"] = "*"
            return response, 200

        response = make_response(jsonify({
            "status": "success",
            "message": "Chatbot Proxy Running"
        }), 200)
        response.headers["Access-Control-Allow-Origin"] = "*"
        return response

    except Exception as e:
        logger.exception("Error in chatbot proxy")
        response = jsonify({"error": str(e)})
        response.headers["Access-Control-Allow-Origin"] = "*"
        return response, 500