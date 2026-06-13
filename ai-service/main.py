from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas.complaint import ComplaintInput, ComplaintInsight, ComplaintIntelligenceResponse
from schemas.gate import GateInput, GateDecision, GateVerificationResponse
from graphs.complaint_graph import create_complaint_graph
from graphs.gate_graph import create_gate_graph

app = FastAPI(title="HostelOS AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

complaint_graph = create_complaint_graph()
gate_graph = create_gate_graph()


@app.get("/health")
async def health_check():
    return {"status": "ok", "service": "HostelOS AI Service"}


@app.post("/ai/complaint-intelligence", response_model=ComplaintIntelligenceResponse)
async def complaint_intelligence(input: ComplaintInput):
    state = {
        "raw_input": input.description,
        "cleaned_input": "",
        "classification": "",
        "similar_complaints": [],
        "pattern_detected": "",
        "suggested_department": "",
        "insight": "",
        "confidence": 0.0,
        "reasoning_trace": [],
    }
    result = complaint_graph.invoke(state)
    insight = ComplaintInsight(
        classification=result["classification"],
        department=result["suggested_department"],
        pattern=result["pattern_detected"],
        confidence=result["confidence"],
    )
    return ComplaintIntelligenceResponse(
        insight=insight,
        reasoning_trace=result["reasoning_trace"],
    )


@app.post("/ai/gate-verification", response_model=GateVerificationResponse)
async def gate_verification(input: GateInput):
    state = {
        "qr_token": input.qr_token,
        "pass_data": {},
        "is_valid": False,
        "leave_approved": False,
        "is_expired": False,
        "decision": "",
        "confidence": 0.0,
        "reasoning_trace": [],
    }
    result = gate_graph.invoke(state)
    decision = GateDecision(
        decision=result["decision"],
        confidence=result["confidence"],
    )
    return GateVerificationResponse(
        decision=decision,
        reasoning_trace=result["reasoning_trace"],
    )
