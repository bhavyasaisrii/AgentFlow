# AgentFlow — Multi-Agent AI Workflow Automation

AgentFlow is an AI-powered multi-agent application that coordinates five specialized agents to process complex user tasks and generate structured results.

## Live Demo

- **Frontend:** https://agentflow-b1e.pages.dev
- **Backend:** https://agentflow-wnh2.onrender.com
- **API Documentation:** https://agentflow-wnh2.onrender.com/docs

## Screenshots

### 1. Application Overview

![AgentFlow application overview](docs/screenshots/agentflow-overview.webp)

*The AgentFlow dashboard, introductory workspace, and task input area used to submit a task for multi-agent processing.*

### 2. Multi-Agent Workspace

![AgentFlow multi-agent workspace](docs/screenshots/agent-workspace.webp)

*The five specialized agents—Manager, Research, Analysis, Execution, and Reviewer—alongside the individual agent contributions area.*

### 3. Developer Profile

![AgentFlow developer profile](docs/screenshots/developer-profile.webp)

*The application’s developer section, featuring the project author’s LinkedIn and GitHub links.*

## Key Features

- Five specialized AI agents working together.
- Automated task coordination.
- Research and information gathering.
- AI-powered analysis and execution.
- Output review and quality checks.
- Individual agent contributions.
- Structured final results through a web dashboard.

## Architecture

```mermaid
flowchart TD
    A[User Task] --> B[React Frontend]
    B --> C[FastAPI Backend]
    C --> D[Manager Agent]
    D --> E[Research Agent]
    E --> F[Analysis Agent]
    F --> G[Execution Agent]
    G --> H[Reviewer Agent]
    H --> I[Final Output]
    I --> B
```

## Five Specialized Agents

| Agent | Responsibility |
|---|---|
| Manager | Coordinates task processing |
| Research | Gathers relevant information |
| Analysis | Analyzes information and findings |
| Execution | Produces requested outputs |
| Reviewer | Reviews output quality and completeness |

## Technology Stack

- **Frontend:** React.js, Vite, JavaScript
- **Backend:** Python, FastAPI
- **AI Integration:** Google Gemini API
- **Deployment:** Cloudflare Pages, Render
- **Version Control:** Git and GitHub

## Local Development

Clone the repository:

```bash
git clone https://github.com/bhavyasaisrii/AgentFlow.git
cd AgentFlow
```

Install frontend dependencies:

```bash
cd frontend
npm install
npm run dev
```

Configure the backend using the project's requirements and environment variables. Keep API keys private and never commit `.env` files.

## Future Enhancements

- Persistent task history
- Advanced agent collaboration
- Additional AI model integrations
- Workflow monitoring and analytics

## Author

**Bhavya Sai Sri**

- GitHub: https://github.com/bhavyasaisrii
- LinkedIn: https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/
