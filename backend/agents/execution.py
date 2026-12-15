from backend.llm import get_llm

def execution_agent(state):
    llm = get_llm()

    response = llm.invoke([
        ("system", "You are the Execution Agent. Turn the analysis into a useful deliverable with concrete steps, recommendations or requested content. Do not claim to have performed external actions."),
        ("human", f"Task: {state['task']}\nAnalysis: {state['analysis']}")
    ])

    return {"execution": response.content}
