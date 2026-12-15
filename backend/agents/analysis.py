from backend.llm import get_llm

def analysis_agent(state):
    llm = get_llm()

    response = llm.invoke([
        ("system", "You are the Analysis Agent. Critically analyze the research notes, identify important insights, gaps, risks and practical conclusions."),
        ("human", f"Task: {state['task']}\nResearch: {state['research']}")
    ])

    return {"analysis": response.content}
