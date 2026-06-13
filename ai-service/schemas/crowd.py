from pydantic import BaseModel


class CrowdAlertInput(BaseModel):
    hostel_code: str = "BLOCK-B"


class CrowdAlert(BaseModel):
    alert_level: str
    metric: str
    current_value: float
    threshold: float
    message: str


class CrowdAlertResponse(BaseModel):
    alerts: list[CrowdAlert]
    overall_status: str
    reasoning_trace: list[dict]
