import { useEffect, useState } from "react";

function App() {
  const [issues, setIssues] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Road");
  const [filter, setFilter] = useState("All");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("issues"));
    if (saved) setIssues(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("issues", JSON.stringify(issues));
  }, [issues]);

  const addIssue = () => {
    if (!title.trim()) return;

    setIssues([
      ...issues,
      {
        id: Date.now(),
        title,
        category,
        status: "Pending",
      },
    ]);
    setTitle("");
  };

  const updateStatus = (id) => {
    setIssues(
      issues.map((issue) =>
        issue.id === id
          ? {
              ...issue,
              status:
                issue.status === "Pending"
                  ? "In Progress"
                  : "Resolved",
            }
          : issue
      )
    );
  };

  const total = issues.length;
  const pending = issues.filter((i) => i.status === "Pending").length;
  const resolved = issues.filter((i) => i.status === "Resolved").length;

  const filteredIssues =
    filter === "All"
      ? issues
      : issues.filter((i) => i.status === filter);

  return (
    <div className="container">
      <h1>🚨 CivicConnect</h1>
      <p className="subtitle">
        Report and track public issues in your city
      </p>

      {/* Stats */}
      <div className="stats">
        <div className="stat">
          <h3>{total}</h3>
          <p>Total</p>
        </div>
        <div className="stat">
          <h3>{pending}</h3>
          <p>Pending</p>
        </div>
        <div className="stat">
          <h3>{resolved}</h3>
          <p>Resolved</p>
        </div>
      </div>

      {/* Form */}
      <div className="form">
        <input
          placeholder="Describe the issue..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select onChange={(e) => setCategory(e.target.value)}>
          <option>Road</option>
          <option>Water</option>
          <option>Electricity</option>
          <option>Cleanliness</option>
        </select>

        <button onClick={addIssue}>Report</button>
      </div>

      {/* Filters */}
      <div className="filters">
        {["All", "Pending", "Resolved"].map((f) => (
          <button
            key={f}
            className={filter === f ? "active" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Issue List */}
      <div className="list">
        {filteredIssues.length === 0 && (
          <p className="empty">No issues found.</p>
        )}

        {filteredIssues.map((issue) => (
          <div key={issue.id} className="card">
            <h3>{issue.title}</h3>
            <p>Category: {issue.category}</p>

            <span className={`badge ${issue.status.toLowerCase().replace(" ", "-")}`}>
              {issue.status}
            </span>

            {issue.status !== "Resolved" && (
              <button
                className="small"
                onClick={() => updateStatus(issue.id)}
              >
                Update Status
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
