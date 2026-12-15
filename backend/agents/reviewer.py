from backend.llm import get_llm


def reviewer_agent(state):
    llm = get_llm()

    review = llm.invoke([
        (
            "system",
            """You are the Reviewer Agent.
            Review the Execution Agent's deliverable.
            Identify strengths, missing information, errors, unsupported claims,
            and specific improvements.
            Return concise, structured review notes using Markdown headings
            and bullet points. Do not simply repeat the deliverable."""
        ),
        (
            "human",
            f"Original task: {state['task']}\n\nDeliverable to review: {state['execution']}"
        )
    ])

    final = llm.invoke([
        (
            "system",
            """You are the final quality editor.
            Use the original task, execution deliverable, and review notes
            to produce the final polished answer.
            Follow the user's requested format.
            Use clear Markdown headings, lists, and tables when useful.
            Correct issues identified by the reviewer.
            Do not invent facts or claim external actions were performed."""
        ),
        (
            "human",
            f"Original task: {state['task']}\n\n"
            f"Execution deliverable: {state['execution']}\n\n"
            f"Review notes: {review.content}"
        )
    ])

    return {
        "reviewer": review.content,
        "final_output": final.content
    }
