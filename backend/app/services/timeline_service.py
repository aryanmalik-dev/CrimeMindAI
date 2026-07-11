from app.services.data_repository import repository


class TimelineService:

    def get_case_timeline(self, case_id: int):

        case = repository.cases[
            repository.cases["CaseMasterID"] == case_id
        ]

        if case.empty:
            return None

        case = case.iloc[0]

        timeline = []

        timeline.append({
            "stage": "Crime Registered",
            "date": str(case["CrimeRegisteredDate"]),
            "description": f"Crime No. {case['CrimeNo']} registered."
        })

        arrests = repository.arrests[
            repository.arrests["CaseMasterID"] == case_id
        ]

        if not arrests.empty:
            for _, row in arrests.iterrows():
                timeline.append({
                    "stage": "Arrest",
                    "date": str(row.get("ArrestDate", "Unknown")),
                    "description": "Accused arrested."
                })

        chargesheets = repository.chargesheets[
            repository.chargesheets["CaseMasterID"] == case_id
        ]

        if not chargesheets.empty:
            for _, row in chargesheets.iterrows():
                timeline.append({
                    "stage": "Charge Sheet",
                    "date": str(row.get("ChargeSheetDate", "Unknown")),
                    "description": "Charge sheet filed."
                })

        return sorted(
            timeline,
            key=lambda x: x["date"]
        )


timeline_service = TimelineService()