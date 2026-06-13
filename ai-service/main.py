from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from schemas.complaint import ComplaintInput, ComplaintInsight, ComplaintIntelligenceResponse
from schemas.gate import GateInput, GateDecision, GateVerificationResponse
from schemas.report import ReportInput, MonthlyReportResponse
from schemas.crowd import CrowdAlertInput, CrowdAlertResponse
from graphs.complaint_graph import create_complaint_graph
from graphs.gate_graph import create_gate_graph
from graphs.report_graph import create_report_graph
from graphs.crowd_graph import create_crowd_graph
from datetime import datetime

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
report_graph = create_report_graph()
crowd_graph = create_crowd_graph()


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


@app.post("/ai/generate-monthly-report", response_model=MonthlyReportResponse)
async def generate_monthly_report(input: ReportInput):
    now = datetime.now()
    state = {
        "hostel_code": input.hostel_code,
        "month": input.month or now.month,
        "year": input.year or now.year,
        "occupancy_stats": {},
        "complaint_stats": {},
        "leave_stats": {},
        "visitor_stats": {},
        "billing_stats": {},
        "mess_feedback": {},
        "recommendations": [],
        "report_sections": [],
        "reasoning_trace": [],
    }
    result = report_graph.invoke(state)
    return MonthlyReportResponse(
        report_sections=result["report_sections"],
        recommendations=result["recommendations"],
        reasoning_trace=result["reasoning_trace"],
    )


@app.post("/ai/crowd-alert", response_model=CrowdAlertResponse)
async def crowd_alert(input: CrowdAlertInput):
    state = {
        "hostel_code": input.hostel_code,
        "occupancy_rate": 0.0,
        "occupancy_total": 0,
        "occupancy_occupied": 0,
        "gate_log_count": 0,
        "gate_baseline": 0,
        "visitor_count": 0,
        "visitor_baseline": 0,
        "occupancy_alert": "",
        "gate_alert": "",
        "visitor_alert": "",
        "alerts": [],
        "overall_status": "",
        "reasoning_trace": [],
    }
    result = crowd_graph.invoke(state)
    return CrowdAlertResponse(
        alerts=result["alerts"],
        overall_status=result["overall_status"],
        reasoning_trace=result["reasoning_trace"],
    )
