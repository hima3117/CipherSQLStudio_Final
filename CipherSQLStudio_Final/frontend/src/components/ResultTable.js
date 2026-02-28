import React from "react";

export default function ResultTable({ rows }) {
  if (!rows || rows.length === 0) return <div>No results</div>;

  const cols = Object.keys(rows[0]);

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {cols.map((c) => (
              <td key={c}>{String(r[c])}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}