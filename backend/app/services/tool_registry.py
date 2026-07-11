import inspect

from app.services.analytics_service import get_summary
from app.services.case_service import case_service
from app.services.hotspot_service import hotspot_service
from app.services.network_service import get_offender_network
from app.services.profile_service import profile_service
from app.services.similar_case_service import similar_case_service
from app.services.timeline_service import timeline_service


class ToolRegistry:

    def __init__(self):

        self.tools = {
            "get_summary": {
                "function": get_summary,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_summary",
                        "description": "Get dashboard crime statistics and analytics summary.",
                        "parameters": {
                            "type": "object",
                            "properties": {},
                        },
                    },
                },
            },
            "get_case": {
                "function": case_service.get_case_summary,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_case",
                        "description": "Retrieve complete summary of a criminal case.",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "case_id": {
                                    "type": "integer",
                                    "description": "CaseMasterID",
                                }
                            },
                            "required": [
                                "case_id"
                            ],
                        },
                    },
                },
            },
            "get_profile": {
                "function": profile_service.get_profile,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_profile",
                        "description": "Retrieve offender profile.",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "person_id": {
                                    "type": "integer"
                                }
                            },
                            "required": [
                                "person_id"
                            ],
                        },
                    },
                },
            },
            "get_timeline": {
                "function": timeline_service.get_case_timeline,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_timeline",
                        "description": "Retrieve investigation timeline for a case.",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "case_id": {
                                    "type": "integer"
                                }
                            },
                            "required": [
                                "case_id"
                            ],
                        },
                    },
                },
            },
            "get_hotspots": {
                "function": hotspot_service.get_hotspots,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_hotspots",
                        "description": "Retrieve crime hotspots.",
                        "parameters": {
                            "type": "object",
                            "properties": {},
                        },
                    },
                },
            },
            "get_similar_cases": {
                "function": similar_case_service.find_similar,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_similar_cases",
                        "description": "Find similar criminal cases.",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "case_id": {
                                    "type": "integer"
                                }
                            },
                            "required": [
                                "case_id"
                            ],
                        },
                    },
                },
            },
            "get_network": {
                "function": get_offender_network,
                "schema": {
                    "type": "function",
                    "function": {
                        "name": "get_network",
                        "description": "Retrieve offender criminal network.",
                        "parameters": {
                            "type": "object",
                            "properties": {
                                "person_id": {
                                    "type": "integer"
                                }
                            },
                            "required": [
                                "person_id"
                            ],
                        },
                    },
                },
            },
        }

    def schemas(self):

        return [
            tool["schema"]
            for tool in self.tools.values()
        ]

    def execute(
        self,
        name: str,
        arguments: dict,
    ):

        if name not in self.tools:
            raise ValueError(f"Unknown tool: {name}")

        fn = self.tools[name]["function"]

        signature = inspect.signature(fn)

        kwargs = {}

        for parameter in signature.parameters.values():

            if parameter.name in arguments:
                kwargs[parameter.name] = arguments[parameter.name]

        return fn(**kwargs)


tool_registry = ToolRegistry()