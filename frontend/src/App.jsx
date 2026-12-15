import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./App.css";

const API_URL = "https://agentflow-wnh2.onrender.com";

const agents = [
  { key: "plan", name: "Manager", role: "Workflow planning", icon: "◈", color: "purple" },
  { key: "research", name: "Research", role: "Knowledge discovery", icon: "⌕", color: "blue" },
  { key: "analysis", name: "Analysis", role: "Critical evaluation", icon: "▥", color: "cyan" },
  { key: "execution", name: "Execution", role: "Solution generation", icon: "⌘", color: "orange" },
  { key: "reviewer", name: "Reviewer", role: "Quality assurance", icon: "✓", color: "green" },
];

function toReadableText(value) {
  if (value == null) return "";

  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(toReadableText).filter(Boolean).join("\n\n");
  }

  if (typeof value === "object") {
    if (typeof value.text === "string") return value.text;
    if (typeof value.content === "string") return value.content;
    if (value.content != null) return toReadableText(value.content);
    if (value.parts != null) return toReadableText(value.parts);
    if (value.output != null) return toReadableText(value.output);
    if (value.message != null) return toReadableText(value.message);

    return Object.entries(value)
      .map(([key, item]) => {
        const text = toReadableText(item);
        return text ? `**${key}**\n\n${text}` : "";
      })
      .filter(Boolean)
      .join("\n\n");
  }

  return String(value);
}

function Markdown({ content }) {
  const readable = toReadableText(content);

  return readable ? (
    <div className="markdown">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {readable}
      </ReactMarkdown>
    </div>
  ) : (
    <p className="muted">No contribution was returned by this agent.</p>
  );
}

function App() {
  const [task, setTask] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("overview");
  const [history, setHistory] = useState([]);
  const [theme, setTheme] = useState("dark");

  async function runAgentFlow(e) {
    e.preventDefault();

    if (task.trim().length < 5) {
      setError("Please enter a task with at least 5 characters.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/run`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: task.trim() }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "The task could not be completed.");
      }

      setResult(data);
      setHistory(previous => [
        { task: task.trim(), result: data, time: new Date().toLocaleString() },
        ...previous,
      ]);
    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to AgentFlow API. Check that the backend is running on port 8000."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  }

  function viewHistory(item) {
    setTask(item.task);
    setResult(item.result);
    setTab("overview");
  }

  return (
    <div className={`app ${theme}`}>
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setTab("overview")}>
          <div className="brand-logo">A<span>.</span></div>
          <div>
            <strong>AgentFlow</strong>
            <small>INTELLIGENT AUTOMATION</small>
          </div>
        </a>

        <div className="nav-label">WORKSPACE</div>
        <button className={`nav-item ${tab === "overview" ? "active" : ""}`}
          onClick={() => setTab("overview")}>
          <span>◫</span> Overview
        </button>
        <button className={`nav-item ${tab === "history" ? "active" : ""}`}
          onClick={() => setTab("history")}>
          <span>◷</span> Execution History
          {history.length > 0 && <span className="nav-count">{history.length}</span>}
        </button>

        <div className="sidebar-spacer" />

        <div className="sidebar-workflow">
          <div className="workflow-orb">✳</div>
          <strong>Five agents. One goal.</strong>
          <p>A coordinated AI workflow that turns complex tasks into useful results.</p>
        </div>

        <div className="sidebar-status">
          <span className="pulse-dot" />
          <div>
            <strong>Backend connection</strong>
            <small>localhost:8000</small>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>AgentFlow</span><span className="slash">/</span>
            <strong>{tab === "history" ? "Execution History" : "Overview"}</strong>
          </div>
          <div className="top-actions">
            <span className="system-status"><i /> System online</span>
            <button className="theme-button" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")}
              title="Toggle theme" aria-label="Toggle theme">
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <div className="profile-avatar">B</div>
          </div>
        </header>

        {tab === "overview" ? (
          <div className="page">
            <section className="hero">
              <div className="hero-content">
                <div className="eyebrow"><span /> MULTI-AGENT AI WORKSPACE</div>
                <h1>Think bigger.<br /><span>Execute smarter.</span></h1>
                <p>
                  Delegate complex tasks to five specialized AI agents.
                  Watch them plan, research, analyze, execute and review
                  your task in one coordinated workflow.
                </p>
                <div className="hero-tags">
                  <span>✦ Gemini AI</span><span>◈ LangGraph</span><span>⌘ Python + React</span>
                </div>
              </div>
              <div className="hero-art" aria-hidden="true">
                <div className="orbit orbit-one" />
                <div className="orbit orbit-two" />
                <div className="orbit-core">A<span>.</span></div>
                <div className="orbit-node node-one">✦</div>
                <div className="orbit-node node-two">⌘</div>
                <div className="orbit-node node-three">◈</div>
              </div>
            </section>

            <section className="section">
              <div className="section-title">
                <div><span className="section-index">01</span><h2>Create a task</h2></div>
                <span className="section-hint">DESCRIBE YOUR OBJECTIVE</span>
              </div>

              <div className="task-panel">
                <form onSubmit={runAgentFlow}>
                  <label htmlFor="task">What should AgentFlow accomplish?</label>
                  <textarea
                    id="task"
                    value={task}
                    onChange={e => setTask(e.target.value)}
                    placeholder="Describe your task in detail. For example: Build a machine learning model to predict student academic performance..."
                    rows={4}
                    disabled={loading}
                  />
                  <div className="task-bottom">
                    <span>✧ Be specific for more useful results</span>
                    <button className="primary-button" type="submit" disabled={loading}>
                      {loading ? <><span className="button-spinner" /> Processing...</> : <>Run agent workflow <span>→</span></>}
                    </button>
                  </div>
                </form>
                {error && <div className="error-box">⚠ {error}</div>}
              </div>
            </section>

            <section className="section">
              <div className="section-title">
                <div><span className="section-index">02</span><h2>Agent workspace</h2></div>
                <span className="section-hint">FIVE SPECIALIZED AGENTS</span>
              </div>
              <p className="section-description">
                Each agent has a dedicated responsibility and contributes
                task-specific work to the shared workflow.
              </p>

              <div className="agent-grid">
                {agents.map((agent, index) => (
                  <div className={`agent-card ${agent.color}`} key={agent.key}>
                    <div className="agent-card-top">
                      <div className="agent-symbol">{agent.icon}</div>
                      <span className={`status-pill ${loading ? "busy" : result ? "done" : ""}`}>
                        {loading ? "Processing" : result ? (result[agent.key] ? "Completed" : "No output") : "Standby"}
                      </span>
                    </div>
                    <div className="agent-number">AGENT 0{index + 1}</div>
                    <h3>{agent.name} Agent</h3>
                    <p>{agent.role}</p>
                    <div className="agent-progress"><span style={{ width: result && result[agent.key] ? "100%" : loading ? "45%" : "0%" }} /></div>
                  </div>
                ))}
              </div>
            </section>

            <section className="section">
              <div className="section-title">
                <div><span className="section-index">03</span><h2>Agent contributions</h2></div>
                <span className="section-hint">INDIVIDUAL OUTPUTS</span>
              </div>
              <p className="section-description">
                Expand an agent to inspect exactly what it contributed to your task.
              </p>

              <div className="contribution-list">
                {agents.map((agent, index) => (
                  <details className="contribution" key={agent.key}>
                    <summary>
                      <div className={`contribution-icon ${agent.color}`}>{agent.icon}</div>
                      <div className="contribution-info">
                        <strong>{agent.name} Agent</strong>
                        <small>{agent.role}</small>
                      </div>
                      <span className="contribution-state">
                        {loading ? "Working" : result ? (result[agent.key] ? "Output available" : "No output") : "Awaiting task"}
                      </span>
                      <span className="chevron">⌄</span>
                    </summary>
                    <div className="contribution-body">
                      {result ? <Markdown content={result[agent.key]} /> :
                        <p className="muted">Submit a task to view this agent's actual contribution.</p>}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            <section className="section final-section">
              <div className="section-title">
                <div><span className="section-index">04</span><h2>Final deliverable</h2></div>
                {result && <span className="final-badge">✓ RESULT GENERATED</span>}
              </div>
              <div className="final-panel">
                {!result && !loading ? (
                  <div className="empty-state">
                    <div className="empty-symbol">✧</div>
                    <h3>Your final result starts here</h3>
                    <p>Submit a task and your reviewed, consolidated answer will appear in this space.</p>
                  </div>
                ) : loading ? (
                  <div className="empty-state">
                    <div className="large-spinner" />
                    <h3>Orchestrating your agents</h3>
                    <p>Five specialized agents are working through your request.</p>
                  </div>
                ) : (
                  <div className="final-content">
                    <div className="final-content-heading">
                      <span>✦</span><div><strong>AgentFlow response</strong><small>Consolidated output from the workflow</small></div>
                    </div>
                    <Markdown content={result.final_output} />
                  </div>
                )}
              </div>
            </section>
          </div>
        ) : (
          <div className="page">
            <section className="page-heading">
              <div className="eyebrow"><span /> WORKSPACE RECORDS</div>
              <h1>Execution <span>history.</span></h1>
              <p>Review tasks submitted during this session.</p>
            </section>
            <section className="history-panel">
              <div className="section-title">
                <div><span className="section-index">01</span><h2>Previous tasks</h2></div>
                <span className="section-hint">{history.length} EXECUTIONS</span>
              </div>
              {history.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-symbol">◷</div>
                  <h3>No executions yet</h3>
                  <p>Your submitted tasks will appear here.</p>
                  <button className="primary-button" onClick={() => setTab("overview")}>Create a task →</button>
                </div>
              ) : history.map((item, index) => (
                <div className="history-row" key={index}>
                  <div className="history-icon">✳</div>
                  <div className="history-text">
                    <strong>{item.task}</strong>
                    <small>{item.time}</small>
                  </div>
                  <span className="status-pill done">Completed</span>
                  <button className="secondary-button" onClick={() => viewHistory(item)}>View result →</button>
                </div>
              ))}
            </section>
          </div>
        )}

        <footer className="footer">
          <div className="footer-credit">
            <span className="footer-mark">A.</span>
            <div>
              <strong>Made by Bhavya Sai Sri</strong>
              <small>CSE Student · KLH University</small>
            </div>
          </div>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/" target="_blank" rel="noreferrer">
              <span>in</span> LinkedIn ↗
            </a>
            <a href="https://github.com/bhavyasaisrii" target="_blank" rel="noreferrer">
              <span>⌘</span> GitHub ↗
            </a>
          </div>
          <div className="copyright">© {new Date().getFullYear()} AgentFlow</div>
        </footer>
      
      <footer className="profile-footer">
        <p className="built-by">DESIGNED & DEVELOPED BY</p>
        <h2 className="creator-name">BHAVYA SAI SRI</h2>
        <p className="creator-role">
          Computer Science Engineering Student | KLH University
        </p>
        <div className="creator-links">
          <a href="https://www.linkedin.com/in/bhavya-bandarupalli-a948bb385/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href="https://github.com/bhavyasaisrii" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </footer>

      </main>
    </div>
  );
}

export default App;
