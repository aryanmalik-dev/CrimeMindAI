from pathlib import Path
import pandas as pd

BASE_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = BASE_DIR / "datasets" / "synthetic"


def get_summary():
    cases = pd.read_csv(DATA_DIR / "casemaster.csv")
    accused = pd.read_csv(DATA_DIR / "accused.csv")
    arrests = pd.read_csv(DATA_DIR / "arrestsurrender.csv")
    chargesheets = pd.read_csv(DATA_DIR / "chargesheetdetails.csv")
    crime_heads = pd.read_csv(DATA_DIR / "crimehead.csv")
    units = pd.read_csv(DATA_DIR / "unit.csv")
    districts = pd.read_csv(DATA_DIR / "district.csv")

    total_cases = len(cases)
    total_accused = len(accused)
    total_arrests = len(arrests)
    total_chargesheets = len(chargesheets)

    arrest_rate = round((total_arrests / total_accused) * 100, 2)
    chargesheet_rate = round((total_chargesheets / total_cases) * 100, 2)

    # Top Crimes
    crime_counts = (
    cases.groupby("CrimeMajorHeadID")
    .size()
    .reset_index(name="count")
    .merge(
        crime_heads,
        left_on="CrimeMajorHeadID",
        right_on="CrimeHeadID"
    )
    .sort_values("count", ascending=False)
    .head(5)
)

    top_crimes = [
        {
            "crime": row["CrimeGroupName"],
            "count": int(row["count"])
        }
        for _, row in crime_counts.iterrows()
    ]

    # Top Districts
    district_case = (
        cases.merge(units, left_on="PoliceStationID", right_on="UnitID")
        .groupby("DistrictID")
        .size()
        .reset_index(name="count")
        .merge(districts, on="DistrictID")
        .sort_values("count", ascending=False)
        .head(5)
    )

    top_districts = [
        {
            "district": row["DistrictName"],
            "count": int(row["count"])
        }
        for _, row in district_case.iterrows()
    ]

    return {
        "total_cases": total_cases,
        "total_accused": total_accused,
        "total_arrests": total_arrests,
        "total_chargesheets": total_chargesheets,
        "arrest_rate": arrest_rate,
        "chargesheet_rate": chargesheet_rate,
        "top_crimes": top_crimes,
        "top_districts": top_districts
    }