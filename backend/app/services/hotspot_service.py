from app.services.data_repository import repository


class HotspotService:

    def get_hotspots(self, limit: int = 10):
        crimes = (
            repository.cases.groupby("PoliceStationID")
            .size()
            .reset_index(name="crime_count")
            .sort_values("crime_count", ascending=False)
            .head(limit)
        )

        return crimes.to_dict("records")

    def get_district_ranking(self):
        ranking = (
            repository.cases.groupby("PoliceStationID")
            .size()
            .reset_index(name="cases")
            .sort_values("cases", ascending=False)
        )

        return ranking.to_dict("records")

    def get_heatmap_points(self):
        points = repository.cases[
            ["latitude", "longitude", "CrimeMajorHeadID"]
        ].dropna()

        return points.to_dict("records")


hotspot_service = HotspotService()