from pathlib import Path
import pandas as pd
import os

BASE_DIR = Path(__file__).resolve().parents[2]
OUTPUT_DIR = BASE_DIR / "datasets" / "synthetic"
os.makedirs(OUTPUT_DIR, exist_ok=True)


def save_csv(data, filename):
    df = pd.DataFrame(data)
    df.to_csv(OUTPUT_DIR / filename, index=False)
    print(f"Generated {filename}")


def generate_lookup_tables():
    # ---------------------------
    # State
    # ---------------------------
    states = [
        {
            "StateID": 1,
            "StateName": "Karnataka",
            "NationalityID": 1,
            "Active": 1
        }
    ]

    # ---------------------------
    # District
    # ---------------------------
    district_names = [
        "Bengaluru Urban", "Bengaluru Rural", "Mysuru", "Mangaluru",
        "Hubballi-Dharwad", "Belagavi", "Shivamogga", "Tumakuru",
        "Ballari", "Kalaburagi", "Raichur", "Bidar", "Koppal",
        "Chikkamagaluru", "Hassan", "Mandya", "Kodagu", "Vijayapura",
        "Davanagere", "Udupi"
    ]

    districts = []
    for i, name in enumerate(district_names, start=1):
        districts.append({
            "DistrictID": i,
            "DistrictName": name,
            "StateID": 1,
            "Active": 1
        })

    # ---------------------------
    # Court
    # ---------------------------
    courts = []
    court_id = 1
    for district in districts:
        courts.append({
            "CourtID": court_id,
            "CourtName": f"{district['DistrictName']} District Court",
            "DistrictID": district["DistrictID"],
            "StateID": 1,
            "Active": 1
        })
        court_id += 1

    # ---------------------------
    # UnitType
    # ---------------------------
    unit_types = [
        {"UnitTypeID": 1, "UnitTypeName": "Police Station", "CityDistState": "District", "Hierarchy": 4, "Active": 1},
        {"UnitTypeID": 2, "UnitTypeName": "Circle Office", "CityDistState": "District", "Hierarchy": 3, "Active": 1},
        {"UnitTypeID": 3, "UnitTypeName": "Commissioner Office", "CityDistState": "City", "Hierarchy": 2, "Active": 1},
    ]

    # ---------------------------
    # Unit
    # ---------------------------
    units = []
    unit_id = 1
    for district in districts:
        for i in range(1, 4):
            units.append({
                "UnitID": unit_id,
                "UnitName": f"{district['DistrictName']} PS {i}",
                "TypeID": 1,
                "ParentUnit": None,
                "NationalityID": 1,
                "StateID": 1,
                "DistrictID": district["DistrictID"],
                "Active": 1
            })
            unit_id += 1

    # ---------------------------
    # Act
    # ---------------------------
    acts = [
        {"ActCode": "IPC", "ActDescription": "Indian Penal Code", "ShortName": "IPC", "Active": 1},
        {"ActCode": "IT", "ActDescription": "Information Technology Act", "ShortName": "IT", "Active": 1},
        {"ActCode": "NDPS", "ActDescription": "Narcotic Drugs and Psychotropic Substances Act", "ShortName": "NDPS", "Active": 1},
    ]

    # ---------------------------
    # Section
    # ---------------------------
    sections = [
        {"ActCode": "IPC", "SectionCode": "302", "SectionDescription": "Murder", "Active": 1},
        {"ActCode": "IPC", "SectionCode": "379", "SectionDescription": "Theft", "Active": 1},
        {"ActCode": "IPC", "SectionCode": "392", "SectionDescription": "Robbery", "Active": 1},
        {"ActCode": "IPC", "SectionCode": "323", "SectionDescription": "Assault", "Active": 1},
        {"ActCode": "IT", "SectionCode": "66C", "SectionDescription": "Identity Theft", "Active": 1},
        {"ActCode": "NDPS", "SectionCode": "21", "SectionDescription": "Drug Possession/Trafficking", "Active": 1},
    ]

    # ---------------------------
    # CrimeHead
    # ---------------------------
    crime_heads = [
        {"CrimeHeadID": 1, "CrimeGroupName": "Property Crimes", "Active": 1},
        {"CrimeHeadID": 2, "CrimeGroupName": "Crimes Against Body", "Active": 1},
        {"CrimeHeadID": 3, "CrimeGroupName": "Cyber Crimes", "Active": 1},
        {"CrimeHeadID": 4, "CrimeGroupName": "Drug Crimes", "Active": 1},
    ]

    # ---------------------------
    # CrimeSubHead
    # ---------------------------
    crime_subheads = [
        {"CrimeSubHeadID": 1, "CrimeHeadID": 1, "CrimeHeadName": "Theft", "SeqID": 1},
        {"CrimeSubHeadID": 2, "CrimeHeadID": 1, "CrimeHeadName": "Robbery", "SeqID": 2},
        {"CrimeSubHeadID": 3, "CrimeHeadID": 2, "CrimeHeadName": "Assault", "SeqID": 3},
        {"CrimeSubHeadID": 4, "CrimeHeadID": 2, "CrimeHeadName": "Murder", "SeqID": 4},
        {"CrimeSubHeadID": 5, "CrimeHeadID": 3, "CrimeHeadName": "Cyber Fraud", "SeqID": 5},
        {"CrimeSubHeadID": 6, "CrimeHeadID": 4, "CrimeHeadName": "Drug Trafficking", "SeqID": 6},
    ]

    # ---------------------------
    # CrimeHeadActSection
    # ---------------------------
    crime_head_act_section = [
        {"CrimeHeadID": 1, "ActCode": "IPC", "SectionCode": "379"},
        {"CrimeHeadID": 1, "ActCode": "IPC", "SectionCode": "392"},
        {"CrimeHeadID": 2, "ActCode": "IPC", "SectionCode": "323"},
        {"CrimeHeadID": 2, "ActCode": "IPC", "SectionCode": "302"},
        {"CrimeHeadID": 3, "ActCode": "IT", "SectionCode": "66C"},
        {"CrimeHeadID": 4, "ActCode": "NDPS", "SectionCode": "21"},
    ]

    # ---------------------------
    # CaseCategory
    # ---------------------------
    case_categories = [
        {"CaseCategoryID": 1, "LookupValue": "FIR"},
        {"CaseCategoryID": 2, "LookupValue": "UDR"},
        {"CaseCategoryID": 3, "LookupValue": "PAR"},
    ]

    # ---------------------------
    # GravityOffence
    # ---------------------------
    gravity_offence = [
        {"GravityOffenceID": 1, "LookupValue": "Heinous"},
        {"GravityOffenceID": 2, "LookupValue": "Non-Heinous"},
    ]

    # ---------------------------
    # CaseStatusMaster
    # ---------------------------
    case_status = [
        {"CaseStatusID": 1, "CaseStatusName": "Under Investigation"},
        {"CaseStatusID": 2, "CaseStatusName": "Charge Sheeted"},
        {"CaseStatusID": 3, "CaseStatusName": "Closed"},
    ]

    # ---------------------------
    # OccupationMaster
    # ---------------------------
    occupations = [
        {"OccupationID": 1, "OccupationName": "Farmer"},
        {"OccupationID": 2, "OccupationName": "Engineer"},
        {"OccupationID": 3, "OccupationName": "Government Employee"},
        {"OccupationID": 4, "OccupationName": "Business"},
        {"OccupationID": 5, "OccupationName": "Student"},
    ]

    # ---------------------------
    # ReligionMaster
    # ---------------------------
    religions = [
        {"ReligionID": 1, "ReligionName": "Hindu"},
        {"ReligionID": 2, "ReligionName": "Muslim"},
        {"ReligionID": 3, "ReligionName": "Christian"},
    ]

    # ---------------------------
    # CasteMaster
    # ---------------------------
    castes = [
        {"caste_master_id": 1, "caste_master_name": "General"},
        {"caste_master_id": 2, "caste_master_name": "OBC"},
        {"caste_master_id": 3, "caste_master_name": "SC"},
        {"caste_master_id": 4, "caste_master_name": "ST"},
    ]

    save_csv(states, "state.csv")
    save_csv(districts, "district.csv")
    save_csv(courts, "court.csv")
    save_csv(unit_types, "unittype.csv")
    save_csv(units, "unit.csv")
    save_csv(acts, "act.csv")
    save_csv(sections, "section.csv")
    save_csv(crime_heads, "crimehead.csv")
    save_csv(crime_subheads, "crimesubhead.csv")
    save_csv(crime_head_act_section, "crimeheadactsection.csv")
    save_csv(case_categories, "casecategory.csv")
    save_csv(gravity_offence, "gravityoffence.csv")
    save_csv(case_status, "casestatusmaster.csv")
    save_csv(occupations, "occupationmaster.csv")
    save_csv(religions, "religionmaster.csv")
    save_csv(castes, "castemaster.csv")