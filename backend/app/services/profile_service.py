from app.services.data_repository import repository


class ProfileService:

    def get_profile(self, person_id: int):

        accused = repository.accused[
            repository.accused["PersonID"] == person_id
        ]

        if accused.empty:
            return None

        accused = accused.copy()

        case_ids = [
            int(x)
            for x in accused["CaseMasterID"].tolist()
        ]

        cases = repository.cases[
            repository.cases["CaseMasterID"].isin(case_ids)
        ].copy()

        crime_history = []

        for _, row in cases.iterrows():
            crime_history.append({
                "case_id": int(row["CaseMasterID"]),
                "crime_no": str(row["CrimeNo"]),
                "crime_date": str(row["CrimeRegisteredDate"]),
                "major_head": int(row["CrimeMajorHeadID"]),
                "minor_head": int(row["CrimeMinorHeadID"]),
            })

        return {
            "person_id": int(person_id),
            "name": str(accused.iloc[0]["AccusedName"]),
            "age": int(accused.iloc[0]["Age"]),
            "occupation": str(accused.iloc[0]["Occupation"]),
            "religion": str(accused.iloc[0]["Religion"]),
            "caste": str(accused.iloc[0]["Caste"]),
            "total_cases": len(case_ids),
            "repeat_offender": len(case_ids) > 1,
            "case_ids": case_ids,
            "crime_history": crime_history,
        }

    def repeat_offenders(self, minimum_cases: int = 2):

        repeat = (
            repository.accused.groupby("PersonID")
            .size()
            .reset_index(name="case_count")
        )

        repeat = repeat[
            repeat["case_count"] >= minimum_cases
        ].sort_values(
            "case_count",
            ascending=False,
        )

        offenders = []

        for _, row in repeat.iterrows():
            offenders.append({
                "person_id": int(row["PersonID"]),
                "case_count": int(row["case_count"]),
            })

        return offenders


profile_service = ProfileService()