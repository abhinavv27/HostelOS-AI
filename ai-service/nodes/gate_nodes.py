from typing import TypedDict, Annotated
import operator
from datetime import datetime
from services.db_service import get_gate_pass_by_token


class GateState(TypedDict):
    qr_token: str
    pass_data: dict
    is_valid: bool
    leave_approved: bool
    is_expired: bool
    decision: str
    confidence: float
    reasoning_trace: Annotated[list, operator.add]


def decode_qr(state: GateState) -> dict:
    qr = state["qr_token"]
    pass_data = get_gate_pass_by_token(qr)
    return {
        "pass_data": pass_data,
        "reasoning_trace": [
            {"node": "decode_qr", "output": f"Decoded QR: {qr}, found: {bool(pass_data)}"}
        ],
    }


def check_pass_validity(state: GateState) -> dict:
    valid = bool(state.get("pass_data"))
    return {
        "is_valid": valid,
        "reasoning_trace": [{"node": "check_pass_validity", "output": f"Pass valid: {valid}"}],
    }


def check_leave_approval(state: GateState) -> dict:
    approved = bool(state.get("pass_data", {}).get("leave_approved", False))
    return {
        "leave_approved": approved,
        "reasoning_trace": [
            {"node": "check_leave_approval", "output": f"Leave approved: {approved}"}
        ],
    }


def check_expiry(state: GateState) -> dict:
    expired = False
    pass_data = state.get("pass_data", {})
    if pass_data:
        expiry = pass_data.get("expiry")
        if expiry:
            try:
                expired = datetime.now().isoformat() > str(expiry) if isinstance(expiry, str) else datetime.now() > expiry
            except (TypeError, ValueError):
                expired = False
    return {
        "is_expired": expired,
        "reasoning_trace": [{"node": "check_expiry", "output": f"Expired: {expired}"}],
    }


def make_decision(state: GateState) -> dict:
    if not state.get("is_valid"):
        decision = "DENIED"
        confidence = 1.0
    elif state.get("is_expired"):
        decision = "DENIED"
        confidence = 1.0
    elif not state.get("leave_approved"):
        decision = "PENDING"
        confidence = 0.7
    else:
        decision = "APPROVED"
        confidence = 1.0
    return {
        "decision": decision,
        "confidence": confidence,
        "reasoning_trace": [
            {"node": "make_decision", "output": f"Decision: {decision} (confidence: {confidence})"}
        ],
    }
