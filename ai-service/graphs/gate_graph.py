from langgraph.graph import StateGraph, END
from nodes.gate_nodes import GateState, decode_qr, check_pass_validity, check_leave_approval, check_expiry, make_decision


def create_gate_graph():
    workflow = StateGraph(GateState)

    workflow.add_node("decode_qr", decode_qr)
    workflow.add_node("check_pass_validity", check_pass_validity)
    workflow.add_node("check_leave_approval", check_leave_approval)
    workflow.add_node("check_expiry", check_expiry)
    workflow.add_node("make_decision", make_decision)

    workflow.set_entry_point("decode_qr")
    workflow.add_edge("decode_qr", "check_pass_validity")
    workflow.add_edge("check_pass_validity", "check_leave_approval")
    workflow.add_edge("check_leave_approval", "check_expiry")
    workflow.add_edge("check_expiry", "make_decision")
    workflow.add_edge("make_decision", END)

    return workflow.compile()
