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

NUM_CASES = 10000


def save_csv(data, filename):
    df = pd.DataFrame(data)
    df.to_csv(OUTPUT_DIR / filename, index=False)
    print(f"Generated {filename}")


def generate_crime_no(case_category_id, district_id, police_station_id, year, serial):
    return f"{case_category_id}{district_id:04d}{police_station_id:04d}{year}{serial:05d}"


def generate_case_no(year, serial):
    return f"{year}{serial:05d}"


def generate_case_tables():
    units = pd.read_csv(OUTPUT_DIR / "unit.csv")
    employees = pd.read_csv(OUTPUT_DIR / "employee.csv")
    courts = pd.read_csv(OUTPUT_DIR / "court.csv")
    case_categories = pd.read_csv(OUTPUT_DIR / "casecategory.csv")
    gravity = pd.read_csv(OUTPUT_DIR / "gravityoffence.csv")
    case_status = pd.read_csv(OUTPUT_DIR / "casestatusmaster.csv")
    crime_heads = pd.read_csv(OUTPUT_DIR / "crimehead.csv")
    crime_subheads = pd.read_csv(OUTPUT_DIR / "crimesubhead.csv")
    occupations = pd.read_csv(OUTPUT_DIR / "occupationmaster.csv")
    religions = pd.read_csv(OUTPUT_DIR / "religionmaster.csv")
    castes = pd.read_csv(OUTPUT_DIR / "castemaster.csv")

    cases = []
    complainants = []
    victims = []
    accused = []

    case_id = 1
    complainant_id = 1
    victim_id = 1
    accused_id = 1

    male_names = [
        "Ramesh", "Suresh", "Arjun", "Rohit",
        "Manjunath", "Kiran", "Vikram", "Naveen", "Prakash"
    ]

    female_names = [
        "Priya", "Kavya", "Lakshmi", "Deepa",
        "Sneha", "Pooja", "Ananya"
    ]

    addresses = [
        "MG Road", "Whitefield", "Indiranagar",
        "Jayanagar", "Rajajinagar", "BTM Layout"
    ]

    criminal_pool = []
    for i in range(1, 2501):
        risk = random.choices(
            ["Low", "Medium", "High"],
            weights=[70, 20, 10]
        )[0]

        if risk == "Low":
            weight = random.randint(1, 2)
        elif risk == "Medium":
            weight = random.randint(3, 8)
        else:
            weight = random.randint(10, 25)

        criminal_pool.extend([i] * weight)

    for serial in range(1, NUM_CASES + 1):
        unit = units.sample(1).iloc[0]
        district_id = unit["DistrictID"]
        police_station_id = unit["UnitID"]

        police_person = employees[
            employees["UnitID"] == police_station_id
        ].sample(1).iloc[0]

        case_category = case_categories.sample(1).iloc[0]
        gravity_offence = gravity.sample(1).iloc[0]
        status = case_status.sample(1).iloc[0]
        crime_head = crime_heads.sample(1).iloc[0]

        subheads = crime_subheads[
            crime_subheads["CrimeHeadID"] == crime_head["CrimeHeadID"]
        ]
        crime_subhead = subheads.sample(1).iloc[0]

        court = courts[
            courts["DistrictID"] == district_id
        ].sample(1).iloc[0]

        year = random.choice([2024, 2025, 2026])

        incident_from = fake.date_between(start_date="-3y", end_date="today")
        incident_to = incident_from + timedelta(days=random.randint(0, 3))
        crime_registered = incident_to + timedelta(days=random.randint(0, 2))
        info_received = incident_from

        latitude = round(random.uniform(11.5, 18.5), 6)
        longitude = round(random.uniform(74.0, 78.5), 6)

        cases.append({
            "CaseMasterID": case_id,
            "CrimeNo": generate_crime_no(
                int(case_category["CaseCategoryID"]),
                int(district_id),
                int(police_station_id),
                year,
                serial
            ),
            "CaseNo": generate_case_no(year, serial),
            "CrimeRegisteredDate": crime_registered,
            "PolicePersonID": int(police_person["EmployeeID"]),
            "PoliceStationID": int(police_station_id),
            "CaseCategoryID": int(case_category["CaseCategoryID"]),
            "GravityOffenceID": int(gravity_offence["GravityOffenceID"]),
            "CrimeMajorHeadID": int(crime_head["CrimeHeadID"]),
            "CrimeMinorHeadID": int(crime_subhead["CrimeSubHeadID"]),
            "CaseStatusID": int(status["CaseStatusID"]),
            "CourtID": int(court["CourtID"]),
            "IncidentFromDate": incident_from,
            "IncidentToDate": incident_to,
            "InfoReceivedPSDate": info_received,
            "latitude": latitude,
            "longitude": longitude,
            "BriefFacts": f"{crime_subhead['CrimeHeadName']} incident reported in Unit {police_station_id}"
        })

        for _ in range(random.randint(1, 2)):
            gender = random.choice([1, 2])
            name = random.choice(male_names if gender == 1 else female_names)

            complainants.append({
                "ComplainantID": complainant_id,
                "CaseMasterID": case_id,
                "ComplainantName": name,
                "Relation": random.choice(["Self", "Father", "Mother", "Brother", "Friend"]),
                "Age": random.randint(18, 75),
                "MobileNo": fake.msisdn()[:10],
                "Address": random.choice(addresses)
            })

            complainant_id += 1

        for _ in range(random.randint(1, 3)):
            gender = random.choice([1, 2, 3])

            if gender == 1:
                name = random.choice(male_names)
            elif gender == 2:
                name = random.choice(female_names)
            else:
                name = random.choice(male_names + female_names)

            victims.append({
                "VictimMasterID": victim_id,
                "CaseMasterID": case_id,
                "VictimName": name,
                "Age": random.randint(10, 80),
                "Caste": int(castes.sample(1).iloc[0]["caste_master_id"]),
                "Religion": int(religions.sample(1).iloc[0]["ReligionID"]),
                "Occupation": int(occupations.sample(1).iloc[0]["OccupationID"]),
                "PresentAddress": random.choice(addresses),
                "PermanentAddress": random.choice(addresses),
                "VictimPolice": random.choice([0, 1])
            })

            victim_id += 1

        used_criminals = set()

        for _ in range(random.randint(1, 4)):
            criminal_id = random.choice(criminal_pool)

            while criminal_id in used_criminals:
                criminal_id = random.choice(criminal_pool)

            used_criminals.add(criminal_id)

            gender = random.choice([1, 2, 3])

            if gender == 1:
                name = random.choice(male_names)
            elif gender == 2:
                name = random.choice(female_names)
            else:
                name = random.choice(male_names + female_names)

            accused.append({
                "AccusedMasterID": accused_id,
                "CaseMasterID": case_id,
                "PersonID": criminal_id,
                "AccusedName": name,
                "Age": random.randint(18, 70),
                "Caste": int(castes.sample(1).iloc[0]["caste_master_id"]),
                "Religion": int(religions.sample(1).iloc[0]["ReligionID"]),
                "Occupation": int(occupations.sample(1).iloc[0]["OccupationID"]),
                "PresentAddress": random.choice(addresses),
                "PermanentAddress": random.choice(addresses),
                "PersonType": random.choice(["Individual", "Gang Member", "Repeat Offender"])
            })

            accused_id += 1

        case_id += 1

    save_csv(cases, "casemaster.csv")
    save_csv(complainants, "complainantdetails.csv")
    save_csv(victims, "victim.csv")
    save_csv(accused, "accused.csv")