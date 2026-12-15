from typing import TypedDict

from langgraph.graph import StateGraph, START, END

from backend.agents.manager import manager_agent
from backend.agents.research import research_agent
from backend.agents.analysis import analysis_agent
from backend.agents.execution import execution_agent
from backend.agents.reviewer import reviewer_agent


class AgentState(TypedDict, total=False):
    task: str
    plan: str
    research: str
    analysis: str
    execution: str
    reviewer: str
    final_output: str


def build_workflow():
    workflow = StateGraph(AgentState)

    workflow.add_node("manager", manager_agent)
    workflow.add_node("researcher", research_agent)
    workflow.add_node("analyst", analysis_agent)
    workflow.add_node("executor", execution_agent)
    workflow.add_node("reviewer", reviewer_agent)

    workflow.add_edge(START, "manager")
    workflow.add_edge("manager", "researcher")
    workflow.add_edge("researcher", "analyst")
    workflow.add_edge("analyst", "executor")
    workflow.add_edge("executor", "reviewer")
    workflow.add_edge("reviewer", END)

    return workflow.compile()


agentflow = build_workflow()


def run_agentflow(task: str):
    return agentflow.invoke({"task": task})
