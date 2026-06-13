from pydantic import BaseModel


class ComplaintInput(BaseModel):
    description: str
    hostel_code: str = ""
    floor: str = ""
    room: str = ""


class ComplaintInsight(BaseModel):
    classification: str
    department: str
    pattern: str
    confidence: float


class ComplaintIntelligenceResponse(BaseModel):
    insight: ComplaintInsight
    reasoning_trace: list
