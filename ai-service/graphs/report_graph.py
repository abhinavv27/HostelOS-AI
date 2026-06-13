from langgraph.graph import StateGraph, END
from nodes.report_nodes import (
    ReportState,
    gather_occupancy_stats,
    gather_complaint_stats,
    gather_leave_stats,
    gather_visitor_stats,
    gather_billing_stats,
    gather_mess_feedback,
    generate_recommendations,
    compile_report,
)


def create_report_graph():
    workflow = StateGraph(ReportState)

    workflow.add_node("gather_occupancy_stats", gather_occupancy_stats)
    workflow.add_node("gather_complaint_stats", gather_complaint_stats)
    workflow.add_node("gather_leave_stats", gather_leave_stats)
    workflow.add_node("gather_visitor_stats", gather_visitor_stats)
    workflow.add_node("gather_billing_stats", gather_billing_stats)
    workflow.add_node("gather_mess_feedback", gather_mess_feedback)
    workflow.add_node("generate_recommendations", generate_recommendations)
    workflow.add_node("compile_report", compile_report)

    workflow.set_entry_point("gather_occupancy_stats")
    workflow.add_edge("gather_occupancy_stats", "gather_complaint_stats")
    workflow.add_edge("gather_complaint_stats", "gather_leave_stats")
    workflow.add_edge("gather_leave_stats", "gather_visitor_stats")
    workflow.add_edge("gather_visitor_stats", "gather_billing_stats")
    workflow.add_edge("gather_billing_stats", "gather_mess_feedback")
    workflow.add_edge("gather_mess_feedback", "generate_recommendations")
    workflow.add_edge("generate_recommendations", "compile_report")
    workflow.add_edge("compile_report", END)

    return workflow.compile()
