from typing import TypedDict, Annotated
import operator
from datetime import datetime, timedelta
from services.gemini_service import GeminiService
from services.db_service import get_occupancy_data, get_recent_gate_logs, get_visitor_analytics


class CrowdState(TypedDict):
    hostel_code: str
    occupancy_rate: float
    occupancy_total: int
    occupancy_occupied: int
    gate_log_count: int
    gate_baseline: int
    visitor_count: int
    visitor_baseline: int
    occupancy_alert: str
    gate_alert: str
    visitor_alert: str
    alerts: list
    overall_status: str
    reasoning_trace: Annotated[list, operator.add]


gemini = GeminiService()


def check_occupancy_level(state: CrowdState) -> dict:
    threshold = 85.0
    hostel_code = state["hostel_code"]
    try:
        data = get_occupancy_data()
        rate = 0.0
        total = 0
        occupied = 0
        for row in data:
            if row.get("hostel_code") == hostel_code:
                total = row.get("total_rooms", 0)
                occupied = row.get("occupied_rooms", 0)
                rate = round((occupied / total * 100) if total else 0, 2)
                break
    except Exception as e:
        rate = 0.0
        total = 0
        occupied = 0
    return {
        "occupancy_rate": rate,
        "occupancy_total": total,
        "occupancy_occupied": occupied,
        "reasoning_trace": [
            {
                "node": "check_occupancy_level",
                "output": f"Occupancy: {rate}% (threshold: {threshold}%)",
            }
        ],
    }


def check_gate_activity(state: CrowdState) -> dict:
    baseline = 20
    try:
        logs = get_recent_gate_logs(limit=100)
        one_hour_ago = datetime.now() - timedelta(hours=1)
        recent_count = 0
        for log in logs:
            scanned = log.get("scanned_at")
            if scanned:
                if isinstance(scanned, str):
                    try:
                        scanned_dt = datetime.fromisoformat(scanned)
                    except (ValueError, TypeError):
                        scanned_dt = datetime.now()
                else:
                    scanned_dt = scanned
                if scanned_dt >= one_hour_ago:
                    recent_count += 1
    except Exception as e:
        recent_count = 0
    return {
        "gate_log_count": recent_count,
        "gate_baseline": baseline,
        "reasoning_trace": [
            {
                "node": "check_gate_activity",
                "output": f"Gate logs (last hour): {recent_count} (baseline: {baseline})",
            }
        ],
    }


def check_visitor_flow(state: CrowdState) -> dict:
    baseline = 10
    hostel_code = state["hostel_code"]
    now = datetime.now()
    try:
        data = get_visitor_analytics(hostel_code, now.month, now.year)
        total = data.get("total", 0)
    except Exception as e:
        total = 0
    return {
        "visitor_count": total,
        "visitor_baseline": baseline,
        "reasoning_trace": [
            {
                "node": "check_visitor_flow",
                "output": f"Visitors this month: {total} (baseline: {baseline})",
            }
        ],
    }


def compare_thresholds(state: CrowdState) -> dict:
    alerts = []
    occ_threshold = 85.0
    gate_threshold = 1.5
    vis_threshold = 2.0

    occ_rate = state.get("occupancy_rate", 0)
    if occ_rate >= occ_threshold:
        level = "HIGH" if occ_rate >= 95 else "MEDIUM"
        alerts.append({
            "alert_level": level,
            "metric": "occupancy_rate",
            "current_value": occ_rate,
            "threshold": occ_threshold,
            "message": f"Occupancy at {occ_rate}% exceeds {occ_threshold}% threshold",
        })

    gate_count = state.get("gate_log_count", 0)
    gate_baseline = state.get("gate_baseline", 20)
    if gate_baseline > 0 and gate_count > gate_baseline * gate_threshold:
        ratio = gate_count / gate_baseline
        level = "HIGH" if ratio >= 3.0 else "MEDIUM"
        alerts.append({
            "alert_level": level,
            "metric": "gate_activity",
            "current_value": float(gate_count),
            "threshold": float(gate_baseline * gate_threshold),
            "message": f"Gate activity {gate_count} is {ratio:.1f}x the baseline",
        })

    vis_count = state.get("visitor_count", 0)
    vis_baseline = state.get("visitor_baseline", 10)
    if vis_baseline > 0 and vis_count > vis_baseline * vis_threshold:
        ratio = vis_count / vis_baseline
        level = "HIGH" if ratio >= 3.0 else "MEDIUM"
        alerts.append({
            "alert_level": level,
            "metric": "visitor_flow",
            "current_value": float(vis_count),
            "threshold": float(vis_baseline * vis_threshold),
            "message": f"Visitor count {vis_count} is {ratio:.1f}x the baseline",
        })

    if not alerts:
        overall_status = "NORMAL"
    elif any(a["alert_level"] == "HIGH" for a in alerts):
        overall_status = "ATTENTION_REQUIRED"
    else:
        overall_status = "CAUTION"

    return {
        "alerts": alerts,
        "overall_status": overall_status,
        "reasoning_trace": [
            {
                "node": "compare_thresholds",
                "output": f"Alerts: {len(alerts)}, Status: {overall_status}",
            }
        ],
    }


def generate_alert(state: CrowdState) -> dict:
    alerts = state.get("alerts", [])
    if not alerts:
        return {
            "reasoning_trace": [
                {"node": "generate_alert", "output": "No alerts to summarize; all metrics normal"}
            ],
        }
    prompt = (
        f"Crowd alert summary for {state['hostel_code']}:\n"
        f"Overall status: {state.get('overall_status', 'UNKNOWN')}\n"
        f"Alerts:\n"
    )
    for a in alerts:
        prompt += f"- [{a['alert_level']}] {a['metric']}: {a['message']}\n"
    prompt += "\nProvide a concise 2-3 sentence summary and suggested actions."
    result = gemini.generate(prompt)
    is_error = result.startswith("Gemini API error:")
    summary = result if not is_error else "Alert generated based on threshold violations."
    return {
        "reasoning_trace": [
            {
                "node": "generate_alert",
                "output": summary,
                "error": result if is_error else None,
            }
        ],
    }
