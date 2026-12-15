from backend.llm import get_llm

def manager_agent(state):
    llm = get_llm()

    response = llm.invoke([
        ("system", "You are the Manager Agent. Break the user's request into a clear plan for research, analysis, execution and review. Be concise."),
        ("human", state["task"])
    ])

    return {"plan": response.content}
