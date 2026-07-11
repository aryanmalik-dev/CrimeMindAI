from pathlib import Path

import pandas as pd


DATA_DIR = (
    Path(__file__)
    .resolve()
    .parents[2]
    / "datasets"
    / "synthetic"
)


class DataRepository:

    def __init__(self):
        self.cases = pd.read_csv(DATA_DIR / "casemaster.csv")
        self.accused = pd.read_csv(DATA_DIR / "accused.csv")
        self.victims = pd.read_csv(DATA_DIR / "victim.csv")
        self.complainants = pd.read_csv(DATA_DIR / "complainantdetails.csv")
        self.arrests = pd.read_csv(DATA_DIR / "arrestsurrender.csv")
        self.chargesheets = pd.read_csv(DATA_DIR / "chargesheetdetails.csv")
        self.crime_heads = pd.read_csv(DATA_DIR / "crimehead.csv")
        self.units = pd.read_csv(DATA_DIR / "unit.csv")
        self.districts = pd.read_csv(DATA_DIR / "district.csv")
        self.acts = pd.read_csv(DATA_DIR / "act.csv")
        self.sections = pd.read_csv(DATA_DIR / "section.csv")


repository = DataRepository()