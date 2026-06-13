from pydantic import BaseModel


class GateInput(BaseModel):
    qr_token: str
    gate_id: str = ""


class GateDecision(BaseModel):
    decision: str
    confidence: float


class GateVerificationResponse(BaseModel):
    decision: GateDecision
    reasoning_trace: list
