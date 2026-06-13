from typing import TypedDict, Annotated
import operator
from services.gemini_service import GeminiService
from services.db_service import get_similar_complaints


class ComplaintState(TypedDict):
    raw_input: str
    cleaned_input: str
    classification: str
    similar_complaints: list
    pattern_detected: str
    suggested_department: str
    insight: str
    confidence: float
    reasoning_trace: Annotated[list, operator.add]


gemini = GeminiService()


def clean_input(state: ComplaintState) -> dict:
    text = state["raw_input"].strip()
    return {
        "cleaned_input": text,
        "reasoning_trace": [{"node": "clean_input", "output": text}],
    }


def classify(state: ComplaintState) -> dict:
    prompt = (
        "Classify this hostel complaint into one of: plumbing, electrical, "
        "cleaning, security, maintenance, noise, other.\n"
        f"Complaint: {state['cleaned_input']}\n"
        "Return only the category name."
    )
    result = gemini.generate(prompt)
    is_error = result.startswith("Gemini API error:")
    classification = result.strip().lower() if not is_error else "other"
    confidence = 0.5 if is_error else 0.9
    return {
        "classification": classification,
        "confidence": confidence,
        "reasoning_trace": [
            {
                "node": "classify",
                "output": classification,
                "error": result if is_error else None,
            }
        ],
    }


def search_similar(state: ComplaintState) -> dict:
    results = get_similar_complaints(state["cleaned_input"])
    return {
        "similar_complaints": results,
        "reasoning_trace": [
            {"node": "search_similar", "output": f"Found {len(results)} similar complaints"}
        ],
    }


def detect_pattern(state: ComplaintState) -> dict:
    prompt = (
        f"Based on the classification '{state['classification']}' and "
        f"{len(state.get('similar_complaints', []))} similar complaints, "
        "detect any pattern or trend in this hostel complaint.\n"
        f"Complaint: {state['cleaned_input']}\n"
        "Provide a brief insight."
    )
    result = gemini.generate(prompt)
    is_error = result.startswith("Gemini API error:")
    pattern = result if not is_error else "Unable to detect pattern"
    confidence = 0.5 if is_error else state.get("confidence", 0.9)
    return {
        "pattern_detected": pattern,
        "confidence": confidence,
        "reasoning_trace": [
            {
                "node": "detect_pattern",
                "output": pattern,
                "error": result if is_error else None,
            }
        ],
    }


def suggest_department(state: ComplaintState) -> dict:
    mapping = {
        "plumbing": "Maintenance Department",
        "electrical": "Electrical Department",
        "cleaning": "Housekeeping",
        "security": "Security Department",
        "maintenance": "Maintenance Department",
        "noise": "Security Department",
        "other": "General Administration",
    }
    dept = mapping.get(state["classification"], "General Administration")
    return {
        "suggested_department": dept,
        "reasoning_trace": [{"node": "suggest_department", "output": dept}],
    }


def generate_insight(state: ComplaintState) -> dict:
    insight = (
        f"Complaint classified as '{state['classification']}', "
        f"suggested department: {state['suggested_department']}. "
        f"Pattern: {state.get('pattern_detected', 'None detected')}"
    )
    return {
        "insight": insight,
        "reasoning_trace": [{"node": "generate_insight", "output": insight}],
    }
