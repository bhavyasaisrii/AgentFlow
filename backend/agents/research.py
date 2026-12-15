from backend.llm import get_llm

def research_agent(state):
    llm = get_llm()

    response = llm.invoke([
        ("system", "You are the Research Agent. Develop relevant research notes for the assigned task. Distinguish established facts from assumptions. Do not invent sources or claim to have browsed the web."),
        ("human", f"Task: {state['task']}\nPlan: {state['plan']}")
    ])

    return {"research": response.content}
