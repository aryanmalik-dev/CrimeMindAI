from app.services.data_repository import repository


class SimilarCaseService:

    def find_similar(self, case_id: int, limit: int = 5):

        target = repository.cases[
            repository.cases["CaseMasterID"] == case_id
        ]

        if target.empty:
            return None

        target = target.iloc[0]

        candidates = repository.cases[
            repository.cases["CaseMasterID"] != case_id
        ].copy()

        score = (
            (candidates["CrimeMajorHeadID"] == target["CrimeMajorHeadID"]).astype(int) * 5
            + (candidates["CrimeMinorHeadID"] == target["CrimeMinorHeadID"]).astype(int) * 3
            + (candidates["PoliceStationID"] == target["PoliceStationID"]).astype(int) * 2
        )

        candidates["score"] = score

        candidates = candidates.sort_values(
            "score",
            ascending=False
        ).head(limit)

        results = []

        for _, row in candidates.iterrows():
            results.append({
                "case_id": int(row["CaseMasterID"]),
                "crime_no": str(row["CrimeNo"]),
                "score": int(row["score"]),
                "major_head": int(row["CrimeMajorHeadID"]),
                "minor_head": int(row["CrimeMinorHeadID"]),
                "registered_date": str(row["CrimeRegisteredDate"])
            })

        return results


similar_case_service = SimilarCaseService()