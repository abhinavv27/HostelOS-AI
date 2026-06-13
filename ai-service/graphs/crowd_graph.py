from langgraph.graph import StateGraph, END
from nodes.crowd_nodes import (
    CrowdState,
    check_occupancy_level,
    check_gate_activity,
    check_visitor_flow,
    compare_thresholds,
    generate_alert,
)


def create_crowd_graph():
    workflow = StateGraph(CrowdState)

    workflow.add_node("check_occupancy_level", check_occupancy_level)
    workflow.add_node("check_gate_activity", check_gate_activity)
    workflow.add_node("check_visitor_flow", check_visitor_flow)
    workflow.add_node("compare_thresholds", compare_thresholds)
    workflow.add_node("generate_alert", generate_alert)

    workflow.set_entry_point("check_occupancy_level")
    workflow.add_edge("check_occupancy_level", "check_gate_activity")
    workflow.add_edge("check_gate_activity", "check_visitor_flow")
    workflow.add_edge("check_visitor_flow", "compare_thresholds")
    workflow.add_edge("compare_thresholds", "generate_alert")
    workflow.add_edge("generate_alert", END)

    return workflow.compile()
