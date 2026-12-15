from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.workflows.orchestrator import run_agentflow

app = FastAPI(
    title="AgentFlow API",
    description="Multi-Agent AI Automation System",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://agentflow-b1e.pages.dev"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TaskRequest(BaseModel):
    task: str = Field(min_length=5, max_length=3000)


@app.get("/")
def home():
    return {
        "project": "AgentFlow",
        "message": "Multi-Agent AI System is running!"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/run")
def run_task(request: TaskRequest):
    try:
        result = run_agentflow(request.task)
        return {
            "status": "success",
            "task": request.task,
            "plan": result.get("plan"),
            "research": result.get("research"),
            "analysis": result.get("analysis"),
            "execution": result.get("execution"),
            "reviewer": result.get("reviewer"),
            "final_output": result.get("final_output"),
        }
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )
