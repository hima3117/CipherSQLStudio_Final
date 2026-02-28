import React from "react";

export default function HintBox({ hint }) {
  if (!hint) return <div>Click "Get Hint" to see guidance.</div>;
  return <div style={{ background: "#f5f5f5", padding: 10 }}>{hint}</div>;
}