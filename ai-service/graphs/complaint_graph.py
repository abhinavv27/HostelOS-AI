from langgraph.graph import StateGraph, END
from nodes.complaint_nodes import ComplaintState, clean_input, classify, search_similar, detect_pattern, suggest_department, generate_insight


def create_complaint_graph():
    workflow = StateGraph(ComplaintState)

    workflow.add_node("clean_input", clean_input)
    workflow.add_node("classify", classify)
    workflow.add_node("search_similar", search_similar)
    workflow.add_node("detect_pattern", detect_pattern)
    workflow.add_node("suggest_department", suggest_department)
    workflow.add_node("generate_insight", generate_insight)

    workflow.set_entry_point("clean_input")
    workflow.add_edge("clean_input", "classify")
    workflow.add_edge("classify", "search_similar")
    workflow.add_edge("search_similar", "detect_pattern")
    workflow.add_edge("detect_pattern", "suggest_department")
    workflow.add_edge("suggest_department", "generate_insight")
    workflow.add_edge("generate_insight", END)

    return workflow.compile()
