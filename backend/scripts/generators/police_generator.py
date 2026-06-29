from pathlib import Path
import pandas as pd
import os
import random
from faker import Faker

fake = Faker("en_IN")

BASE_DIR = Path(__file__).resolve().parents[2]
OUTPUT_DIR = BASE_DIR / "datasets" / "synthetic"
os.makedirs(OUTPUT_DIR, exist_ok=True)


def save_csv(data, filename):
    df = pd.DataFrame(data)
    df.to_csv(OUTPUT_DIR / filename, index=False)
    print(f"Generated {filename}")


def generate_police_tables():
    units = pd.read_csv(OUTPUT_DIR / "unit.csv")
    districts = pd.read_csv(OUTPUT_DIR / "district.csv")

    # ---------------------------
    # Rank
    # ---------------------------
    ranks = [
        {"RankID": 1, "RankName": "DGP", "Hierarchy": 1, "Active": 1},
        {"RankID": 2, "RankName": "IGP", "Hierarchy": 2, "Active": 1},
        {"RankID": 3, "RankName": "SP", "Hierarchy": 3, "Active": 1},
        {"RankID": 4, "RankName": "DSP", "Hierarchy": 4, "Active": 1},
        {"RankID": 5, "RankName": "Inspector", "Hierarchy": 5, "Active": 1},
        {"RankID": 6, "RankName": "SI", "Hierarchy": 6, "Active": 1},
        {"RankID": 7, "RankName": "Constable", "Hierarchy": 7, "Active": 1},
    ]

    # ---------------------------
    # Designation
    # ---------------------------
    designations = [
        {"DesignationID": 1, "DesignationName": "Investigation Officer", "Active": 1, "SortOrder": 1},
        {"DesignationID": 2, "DesignationName": "Station House Officer", "Active": 1, "SortOrder": 2},
        {"DesignationID": 3, "DesignationName": "Crime Analyst", "Active": 1, "SortOrder": 3},
        {"DesignationID": 4, "DesignationName": "Cyber Cell Officer", "Active": 1, "SortOrder": 4},
    ]

    # ---------------------------
    # Employee
    # ---------------------------
    employees = []
    employee_id = 1

    first_names = [
        "Ramesh", "Suresh", "Arjun", "Priya", "Kavya",
        "Manjunath", "Lakshmi", "Rohit", "Sneha", "Deepa"
    ]

    for _, unit in units.iterrows():
        for _ in range(random.randint(10, 20)):
            employees.append({
                "EmployeeID": employee_id,
                "DistrictID": unit["DistrictID"],
                "UnitID": unit["UnitID"],
                "RankID": random.randint(4, 7),
                "DesignationID": random.randint(1, 4),
                "KGID": f"KG{employee_id:06d}",
                "FirstName": random.choice(first_names),
                "EmployeeDOB": fake.date_of_birth(minimum_age=25, maximum_age=58),
                "GenderID": random.randint(1, 3),
                "BloodGroupID": random.randint(1, 8),
                "PhysicallyChallenged": random.randint(0, 1),
                "AppointmentDate": fake.date_between(start_date="-20y", end_date="-1y")
            })
            employee_id += 1

    save_csv(ranks, "rank.csv")
    save_csv(designations, "designation.csv")
    save_csv(employees, "employee.csv")