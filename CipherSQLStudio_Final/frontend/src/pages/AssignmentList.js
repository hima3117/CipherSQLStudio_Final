import React, { useEffect, useState } from "react";

export default function AssignmentList({ onSelect }) {
  const [assignments, setAssignments] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/assignments")
      .then((r) => r.json())
      .then((data) => setAssignments(Array.isArray(data) ? data : []))
      .catch(() => setError("Backend not reachable (is it running on 5000?)"));
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>CipherSQLStudio</h2>
      <p>Select an assignment to start practicing SQL.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {assignments.length === 0 ? (
        <p>Loading assignments...</p>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {assignments.map((a) => (
            <div
              key={a.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: 10,
                padding: 12,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3 style={{ margin: 0 }}>{a.title}</h3>
                <span
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: 999,
                    padding: "4px 10px",
                    fontSize: 12,
                  }}
                >
                  {a.difficulty || "Easy"}
                </span>
              </div>

              <p style={{ marginTop: 8 }}>{a.description}</p>

              <button onClick={() => onSelect(a)} style={{ padding: "10px 14px" }}>
                Start
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}