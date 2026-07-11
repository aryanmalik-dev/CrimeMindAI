from app.services.data_repository import repository


class CaseService:

    def get_case(self, case_id: int):

        case = repository.cases[
            repository.cases["CaseMasterID"] == case_id
        ]

        if case.empty:
            return None

        case = case.iloc[0]

        accused = repository.accused[
            repository.accused["CaseMasterID"] == case_id
        ]

        victims = repository.victims[
            repository.victims["CaseMasterID"] == case_id
        ]

        complainants = repository.complainants[
            repository.complainants["CaseMasterID"] == case_id
        ]

        return {
            "case": case.to_dict(),
            "accused": accused.to_dict("records"),
            "victims": victims.to_dict("records"),
            "complainants": complainants.to_dict("records"),
        }

    def search_by_crime_number(self, crime_no: str):

        result = repository.cases[
            repository.cases["CrimeNo"]
            .astype(str)
            .str.contains(crime_no, case=False)
        ]

        return result.to_dict("records")

    def search_by_case_number(self, case_no: str):

        result = repository.cases[
            repository.cases["CaseNo"]
            .astype(str)
            .str.contains(case_no, case=False)
        ]

        return result.to_dict("records")

    def search_by_accused(self, name: str):

        accused = repository.accused[
            repository.accused["AccusedName"]
            .str.contains(name, case=False, na=False)
        ]

        return accused.to_dict("records")

    def search_by_victim(self, name: str):

        victims = repository.victims[
            repository.victims["VictimName"]
            .str.contains(name, case=False, na=False)
        ]

        return victims.to_dict("records")

    def search_by_complainant(self, name: str):

        complainants = repository.complainants[
            repository.complainants["ComplainantName"]
            .str.contains(name, case=False, na=False)
        ]

        return complainants.to_dict("records")


    def get_case_summary(self, case_id: int):

        data = self.get_case(case_id)

        if data is None:
            return None

        case = data["case"]

        return {
            "case_id": case["CaseMasterID"],
            "crime_no": case["CrimeNo"],
            "case_no": case["CaseNo"],
            "crime_date": case["CrimeRegisteredDate"],
            "status": case["CaseStatusID"],
            "major_head": case["CrimeMajorHeadID"],
            "minor_head": case["CrimeMinorHeadID"],
            "brief_facts": case["BriefFacts"],
            "accused_count": len(data["accused"]),
            "victim_count": len(data["victims"]),
            "complainant_count": len(data["complainants"]),
            "location": {
                "latitude": case["latitude"],
                "longitude": case["longitude"],
            },
        }


case_service = CaseService()