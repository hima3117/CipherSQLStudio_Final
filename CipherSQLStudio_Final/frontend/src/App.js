import React, { useState } from "react";
import AssignmentList from "./pages/AssignmentList";
import AssignmentAttempt from "./pages/AssignmentAttempt";

export default function App() {
  const [selected, setSelected] = useState(null);

  if (!selected) {
    return <AssignmentList onSelect={setSelected} />;
  }

  return (
    <div>
      <div style={{ padding: 16 }}>
        <button onClick={() => setSelected(null)} style={{ padding: "8px 12px" }}>
          ← Back to Assignments
        </button>
      </div>

      <AssignmentAttempt assignment={selected} />
    </div>
  );
}