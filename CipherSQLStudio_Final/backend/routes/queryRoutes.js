const router = require("express").Router();
const pool = require("../db/postgres");

router.post("/execute", async (req, res) => {
  const query = (req.body.query || "").toString();

  if (!query.trim()) return res.status(400).json({ error: "Query is required." });

  const q = query.toLowerCase();

  if (!q.trim().startsWith("select")) {
    return res.status(400).json({ error: "Only SELECT queries are allowed." });
  }

  const blocked = ["delete", "update", "insert", "drop", "alter", "truncate", "create", "grant", "revoke"];
  if (blocked.some((w) => q.includes(w))) {
    return res.status(400).json({ error: "Unsafe query blocked. Only safe SELECT allowed." });
  }

  const statements = q.split(";").map((s) => s.trim()).filter(Boolean);
  if (statements.length > 1) {
    return res.status(400).json({ error: "Multiple statements not allowed." });
  }

  try {
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;