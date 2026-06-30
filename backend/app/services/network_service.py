from pathlib import Path
import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = BASE_DIR / "datasets" / "synthetic"


def get_offender_network(person_id: int):
    accused = pd.read_csv(DATA_DIR / "accused.csv")
    cases = pd.read_csv(DATA_DIR / "casemaster.csv")
    crime_heads = pd.read_csv(DATA_DIR / "crimehead.csv")

    offender_rows = accused[accused["PersonID"] == person_id]

    if len(offender_rows) == 0:
        return {"error": "Offender not found"}

    case_ids = offender_rows["CaseMasterID"].unique().tolist()

    linked_cases = cases[
        cases["CaseMasterID"].isin(case_ids)
    ]

    co_accused = accused[
        (accused["CaseMasterID"].isin(case_ids)) &
        (accused["PersonID"] != person_id)
    ]

    co_accused_counts = (
        co_accused.groupby("PersonID")
        .size()
        .reset_index(name="connections")
        .sort_values("connections", ascending=False)
        .head(10)
    )

    crime_counts = (
        linked_cases.groupby("CrimeMajorHeadID")
        .size()
        .reset_index(name="count")
        .merge(
            crime_heads,
            left_on="CrimeMajorHeadID",
            right_on="CrimeHeadID"
        )
        .sort_values("count", ascending=False)
    )

    top_crimes = [
        row["CrimeGroupName"]
        for _, row in crime_counts.iterrows()
    ]

    top_connections = [
        {
            "person_id": int(row["PersonID"]),
            "connections": int(row["connections"])
        }
        for _, row in co_accused_counts.iterrows()
    ]

    network_strength = len(case_ids) + len(co_accused)

    return {
        "offender_id": person_id,
        "total_cases": len(case_ids),
        "linked_cases": case_ids[:20],
        "co_accused_count": len(co_accused),
        "top_connections": top_connections,
        "crime_types": top_crimes,
        "network_strength": int(network_strength)
    }