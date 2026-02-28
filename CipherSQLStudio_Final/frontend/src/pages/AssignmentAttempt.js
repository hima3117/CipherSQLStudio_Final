import React, { useEffect, useState } from "react";
import SQLEditor from "../components/SQLEditor";
import ResultTable from "../components/ResultTable";
import HintBox from "../components/HintBox";

export default function AssignmentAttempt({ assignment }) {
  const [query, setQuery] = useState(
    "SELECT id, name, salary FROM employees WHERE salary > 50000;"
  );

  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [hint, setHint] = useState("");
  const [loading, setLoading] = useState(false);

  const [sample, setSample] = useState(null);
  const [sampleError, setSampleError] = useState("");

  const questionText =
    "Find employees with salary greater than 50000. Return id, name, salary.";

  const requirements = [
    "Use WHERE clause",
    "Select only required columns",
    "No UPDATE/DELETE allowed",
  ];

  useEffect(() => {
    const loadSample = async () => {
      setSampleError("");
      try {
        const res = await fetch("http://localhost:5000/api/assignments/sample-data");
        const data = await res.json();

        if (!res.ok) {
          setSample(null);
          setSampleError(data.error || "Failed to load sample data");
        } else {
          setSample(data);
        }
      } catch {
        setSample(null);
        setSampleError("Sample data service not reachable");
      }
    };

    loadSample();
  }, []);

  const executeQuery = async () => {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      const res = await fetch("http://localhost:5000/api/query/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Query failed");
        setResults([]);
      } else {
        setResults(Array.isArray(data) ? data : []);
      }
    } catch {
      setError("Backend not reachable (is backend running on 5000?)");
      setResults([]);
    }

    setLoading(false);
  };

  const getHint = async () => {
    setHint("");
    try {
      const res = await fetch("http://localhost:5000/api/hint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: questionText,
          userQuery: query,
          rules: requirements,
        }),
      });

      const data = await res.json();
      setHint(data.hint || "No hint available");
    } catch {
      setHint("Hint service not reachable");
    }
  };

  return (
    <div className="attempt">
      {/* ✅ Selected assignment info */}
      <div className="attempt__header">
        <h2>{assignment?.title || "Assignment Attempt"}</h2>
        {assignment?.description ? <p>{assignment.description}</p> : null}
      </div>

      {/* ✅ Question Panel */}
      <div className="attempt__question">
        <h3>Question</h3>
        <p>{questionText}</p>
        <ul>
          {requirements.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>

      {/* ✅ Sample Data Panel */}
      <div className="attempt__sample">
        <h3>Sample Data</h3>

        {sampleError && <p style={{ color: "red" }}>{sampleError}</p>}

        {!sample && !sampleError ? (
          <p>Loading sample data...</p>
        ) : sample ? (
          <>
            <p>
              <b>{sample.table}</b>(
              {sample.columns.map((c) => c.column_name).join(", ")})
            </p>

            <div style={{ overflowX: "auto" }}>
              <table border="1" cellPadding="8">
                <thead>
                  <tr>
                    {sample.columns.map((c) => (
                      <th key={c.column_name}>{c.column_name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sample.rows.map((row, i) => (
                    <tr key={i}>
                      {sample.columns.map((c) => (
                        <td key={c.column_name}>
                          {row[c.column_name] === null ||
                          row[c.column_name] === undefined
                            ? ""
                            : String(row[c.column_name])}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <small>Rows are preloaded by admin (sample preview).</small>
          </>
        ) : null}
      </div>

      {/* ✅ Editor Panel */}
      <div className="attempt__editor">
        <h3>SQL Editor</h3>
        <SQLEditor setQuery={setQuery} />

        <div style={{ marginTop: 10 }}>
          <button className="btn" onClick={executeQuery} disabled={loading}>
            {loading ? "Executing..." : "Execute Query"}
          </button>

          <button className="btn" onClick={getHint} style={{ marginLeft: 10 }}>
            Get Hint
          </button>
        </div>

        {error && <p style={{ color: "red", marginTop: 10 }}>{error}</p>}
      </div>

      {/* ✅ Results Panel */}
      <div className="attempt__results">
        <h3>Results</h3>
        <ResultTable rows={results} />
      </div>

      {/* ✅ Hint Panel */}
      <div className="attempt__hint">
        <h3>Hint</h3>
        <HintBox hint={hint} />
      </div>
    </div>
  );
}