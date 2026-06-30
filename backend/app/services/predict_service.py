from app.services.network_service import get_offender_network


def predict_offender_risk(person_id: int):
    network_data = get_offender_network(person_id)

    if "error" in network_data:
        return network_data

    total_cases = network_data["total_cases"]
    co_accused = network_data["co_accused_count"]
    crime_types = network_data["crime_types"]

    # Risk scoring model
    case_score = min(total_cases * 1.2, 40)
    network_score = min(co_accused * 0.25, 35)
    crime_score = min(len(crime_types) * 6, 25)

    risk_score = round(case_score + network_score + crime_score)

    if risk_score >= 75:
        risk_level = "HIGH"
    elif risk_score >= 45:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    reoffend_probability = min(risk_score + 5, 99)

    reasons = [
        f"{total_cases} linked cases",
        f"{co_accused} criminal connections",
        f"Involved in {len(crime_types)} crime categories",
    ]

    return {
        "offender_id": person_id,
        "risk_score": risk_score,
        "risk_level": risk_level,
        "reoffend_probability": reoffend_probability,
        "reasons": reasons,
    }