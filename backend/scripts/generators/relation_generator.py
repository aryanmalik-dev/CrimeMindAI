from pathlib import Path
import pandas as pd
import random
import os
from faker import Faker
from datetime import timedelta

fake = Faker("en_IN")

BASE_DIR = Path(__file__).resolve().parents[2]
OUTPUT_DIR = BASE_DIR / "datasets" / "synthetic"
os.makedirs(OUTPUT_DIR, exist_ok=True)


def save_csv(data, filename):
    df = pd.DataFrame(data)
    df.to_csv(OUTPUT_DIR / filename, index=False)
    print(f"Generated {filename}")


def generate_relation_tables():
    cases = pd.read_csv(OUTPUT_DIR / "casemaster.csv")
    accused = pd.read_csv(OUTPUT_DIR / "accused.csv")
    employees = pd.read_csv(OUTPUT_DIR / "employee.csv")
    crimehead_map = pd.read_csv(OUTPUT_DIR / "crimeheadactsection.csv")

    arrests = []
    chargesheets = []
    act_sections = []

    arrest_id = 1
    chargesheet_id = 1

    # ----------------------------
    # ArrestSurrender
    # ----------------------------
    for _, row in accused.iterrows():
        if random.random() < 0.72:
            case_id = row["CaseMasterID"]

            case_row = cases[cases["CaseMasterID"] == case_id].iloc[0]

            io_candidates = employees[
                employees["UnitID"] == case_row["PoliceStationID"]
            ]

            if len(io_candidates) > 0:
                io = io_candidates.sample(1).iloc[0]
            else:
                io = employees.sample(1).iloc[0]

            arrest_date = pd.to_datetime(case_row["CrimeRegisteredDate"]) + timedelta(
                days=random.randint(0, 30)
            )

            arrests.append({
                "ArrestSurrenderID": arrest_id,
                "CaseMasterID": case_id,
                "AccusedMasterID": row["AccusedMasterID"],
                "ArrestDate": arrest_date.date(),
                "ArrestType": random.choice(["Arrested", "Surrendered"]),
                "IOID": int(io["EmployeeID"])
            })

            arrest_id += 1

    # ----------------------------
    # ChargesheetDetails
    # ----------------------------
    for _, row in cases.iterrows():
        if random.random() < 0.55:
            chargesheet_date = pd.to_datetime(row["CrimeRegisteredDate"]) + timedelta(
                days=random.randint(30, 180)
            )

            chargesheets.append({
                "ChargesheetID": chargesheet_id,
                "CaseMasterID": row["CaseMasterID"],
                "ChargesheetDate": chargesheet_date.date(),
                "FinalReport": random.choice([
                    "Submitted",
                    "Pending",
                    "Conviction Recommended"
                ])
            })

            chargesheet_id += 1

    # ----------------------------
    # ActSectionAssociation
    # ----------------------------
    for _, row in cases.iterrows():
        crime_head_id = row["CrimeMajorHeadID"]

        matching = crimehead_map[
            crimehead_map["CrimeHeadID"] == crime_head_id
        ]

        for _, m in matching.iterrows():
            act_sections.append({
                "CaseMasterID": row["CaseMasterID"],
                "ActCode": m["ActCode"],
                "SectionCode": m["SectionCode"]
            })

    save_csv(arrests, "arrestsurrender.csv")
    save_csv(chargesheets, "chargesheetdetails.csv")
    save_csv(act_sections, "actsectionassociation.csv")