from typing import TypedDict, Annotated
import operator
from datetime import datetime
from services.gemini_service import GeminiService
from services.db_service import (
    get_occupancy_data,
    get_complaint_analytics,
    get_leave_analytics,
    get_visitor_analytics,
    get_billing_analytics,
    get_mess_analytics,
)


class ReportState(TypedDict):
    hostel_code: str
    month: int
    year: int
    occupancy_stats: dict
    complaint_stats: dict
    leave_stats: dict
    visitor_stats: dict
    billing_stats: dict
    mess_feedback: dict
    recommendations: list[str]
    report_sections: list
    reasoning_trace: Annotated[list, operator.add]


gemini = GeminiService()


def gather_occupancy_stats(state: ReportState) -> dict:
    month = state.get("month", datetime.now().month)
    year = state.get("year", datetime.now().year)
    hostel_code = state["hostel_code"]
    try:
        data = get_occupancy_data()
        stats = {"total_rooms": 0, "occupied_rooms": 0, "occupancy_rate": 0.0}
        for row in data:
            if row.get("hostel_code") == hostel_code:
                total = row.get("total_rooms", 0)
                occupied = row.get("occupied_rooms", 0)
                stats = {
                    "total_rooms": total,
                    "occupied_rooms": occupied,
                    "occupancy_rate": round((occupied / total * 100) if total else 0, 2),
                }
                break
    except Exception as e:
        stats = {"error": str(e)}
    return {
        "occupancy_stats": stats,
        "reasoning_trace": [{"node": "gather_occupancy_stats", "output": stats}],
    }


def gather_complaint_stats(state: ReportState) -> dict:
    month = state.get("month", datetime.now().month)
    year = state.get("year", datetime.now().year)
    hostel_code = state["hostel_code"]
    try:
        data = get_complaint_analytics(hostel_code, month, year)
        stats = {
            "by_category": data.get("by_category", {}),
            "by_priority": data.get("by_priority", {}),
            "by_status": data.get("by_status", {}),
            "total": data.get("total", 0),
        }
    except Exception as e:
        stats = {"error": str(e)}
    return {
        "complaint_stats": stats,
        "reasoning_trace": [{"node": "gather_complaint_stats", "output": stats}],
    }


def gather_leave_stats(state: ReportState) -> dict:
    month = state.get("month", datetime.now().month)
    year = state.get("year", datetime.now().year)
    hostel_code = state["hostel_code"]
    try:
        data = get_leave_analytics(hostel_code, month, year)
        stats = {
            "by_status": data.get("by_status", {}),
            "avg_duration_days": data.get("avg_duration_days", 0),
            "total": data.get("total", 0),
        }
    except Exception as e:
        stats = {"error": str(e)}
    return {
        "leave_stats": stats,
        "reasoning_trace": [{"node": "gather_leave_stats", "output": stats}],
    }


def gather_visitor_stats(state: ReportState) -> dict:
    month = state.get("month", datetime.now().month)
    year = state.get("year", datetime.now().year)
    hostel_code = state["hostel_code"]
    try:
        data = get_visitor_analytics(hostel_code, month, year)
        stats = {
            "by_status": data.get("by_status", {}),
            "total": data.get("total", 0),
        }
    except Exception as e:
        stats = {"error": str(e)}
    return {
        "visitor_stats": stats,
        "reasoning_trace": [{"node": "gather_visitor_stats", "output": stats}],
    }


def gather_billing_stats(state: ReportState) -> dict:
    month = state.get("month", datetime.now().month)
    year = state.get("year", datetime.now().year)
    hostel_code = state["hostel_code"]
    try:
        data = get_billing_analytics(hostel_code, month, year)
        stats = {
            "total_amount": data.get("total_amount", 0),
            "paid_amount": data.get("paid_amount", 0),
            "pending_amount": data.get("pending_amount", 0),
            "overdue_amount": data.get("overdue_amount", 0),
            "by_type": data.get("by_type", {}),
        }
    except Exception as e:
        stats = {"error": str(e)}
    return {
        "billing_stats": stats,
        "reasoning_trace": [{"node": "gather_billing_stats", "output": stats}],
    }


def gather_mess_feedback(state: ReportState) -> dict:
    month = state.get("month", datetime.now().month)
    year = state.get("year", datetime.now().year)
    hostel_code = state["hostel_code"]
    try:
        data = get_mess_analytics(hostel_code, month, year)
        stats = {
            "avg_rating": data.get("avg_rating", 0),
            "by_meal_type": data.get("by_meal_type", {}),
            "total_responses": data.get("total_responses", 0),
        }
    except Exception as e:
        stats = {"error": str(e)}
    return {
        "mess_feedback": stats,
        "reasoning_trace": [{"node": "gather_mess_feedback", "output": stats}],
    }


def generate_recommendations(state: ReportState) -> dict:
    prompt = (
        f"Based on the following monthly hostel report data for {state['hostel_code']}, "
        f"generate 3-5 actionable recommendations.\n\n"
        f"Occupancy: {state['occupancy_stats']}\n"
        f"Complaints: {state['complaint_stats']}\n"
        f"Leaves: {state['leave_stats']}\n"
        f"Visitors: {state['visitor_stats']}\n"
        f"Billing: {state['billing_stats']}\n"
        f"Mess Feedback: {state['mess_feedback']}\n\n"
        "Return a numbered list of recommendations."
    )
    result = gemini.generate(prompt)
    is_error = result.startswith("Gemini API error:")
    recommendations = []
    if is_error:
        recommendations = ["Unable to generate recommendations at this time."]
    else:
        for line in result.strip().split("\n"):
            line = line.strip()
            if line and (line[0].isdigit() or line.startswith("-")):
                recommendations.append(line.lstrip("0123456789.- ").strip())
        if not recommendations:
            recommendations = [result.strip()]
    return {
        "recommendations": recommendations,
        "reasoning_trace": [
            {
                "node": "generate_recommendations",
                "output": recommendations,
                "error": result if is_error else None,
            }
        ],
    }


def compile_report(state: ReportState) -> dict:
    sections = [
        {
            "title": "Occupancy Overview",
            "content": f"Total rooms: {state['occupancy_stats'].get('total_rooms', 'N/A')}, "
            f"Occupied: {state['occupancy_stats'].get('occupied_rooms', 'N/A')}, "
            f"Rate: {state['occupancy_stats'].get('occupancy_rate', 'N/A')}%",
            "data": state["occupancy_stats"],
        },
        {
            "title": "Complaint Analytics",
            "content": f"Total complaints: {state['complaint_stats'].get('total', 'N/A')}",
            "data": state["complaint_stats"],
        },
        {
            "title": "Leave Statistics",
            "content": f"Total leaves: {state['leave_stats'].get('total', 'N/A')}, "
            f"Avg duration: {state['leave_stats'].get('avg_duration_days', 'N/A')} days",
            "data": state["leave_stats"],
        },
        {
            "title": "Visitor Log",
            "content": f"Total visitors: {state['visitor_stats'].get('total', 'N/A')}",
            "data": state["visitor_stats"],
        },
        {
            "title": "Billing Summary",
            "content": f"Total: {state['billing_stats'].get('total_amount', 'N/A')}, "
            f"Paid: {state['billing_stats'].get('paid_amount', 'N/A')}, "
            f"Pending: {state['billing_stats'].get('pending_amount', 'N/A')}, "
            f"Overdue: {state['billing_stats'].get('overdue_amount', 'N/A')}",
            "data": state["billing_stats"],
        },
        {
            "title": "Mess Feedback",
            "content": f"Average rating: {state['mess_feedback'].get('avg_rating', 'N/A')}/5, "
            f"Total responses: {state['mess_feedback'].get('total_responses', 'N/A')}",
            "data": state["mess_feedback"],
        },
    ]
    return {
        "report_sections": sections,
        "reasoning_trace": [{"node": "compile_report", "output": f"Compiled {len(sections)} sections"}],
    }
