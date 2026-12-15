# AgentFlow — Multi-Agent AI Workflow Automation

AgentFlow is an AI-powered multi-agent application that coordinates five specialized agents to process complex user tasks and generate structured results.

## Live Demo

- Frontend: https://agentflow-b1e.pages.dev
- Backend: https://agentflow-wnh2.onrender.com
- API Documentation: https://agentflow-wnh2.onrender.com/docs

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
    I --> BFive Specialized Agents
Agent	Responsibility
Manager	Coordinates task processing
Research	Gathers relevant information
Analysis	Analyzes information and findings
Execution	Produces requested outputs
Reviewer	Reviews output quality and completeness
Technology Stack
- Frontend: React.js, Vite, JavaScript
- Backend: Python, FastAPI
- AI Integration: Google Gemini API
- Deployment: Cloudflare Pages, Render
- Version Control: Git and GitHub
Local Development
Clone the repository:
git clone https://github.com/bhavyasaisrii/AgentFlow.git
cd AgentFlow


Install frontend dependencies:
cd frontend
npm install
npm run dev


Configure the backend using the project's requirements and environment variables. Keep API keys private and never commit .env files.
Future Enhancements
- Persistent task history
- Advanced agent collaboration
- Additional AI model integrations
- Workflow monitoring and analytics
Author
Bhavya Sai Sri
- GitHub: https://github.com/bhavyasaisrii
- LinkedIn: https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/


