const router = require("express").Router();
const pool = require("../db/postgres");

router.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Employees Salary",
      difficulty: "Easy",
      description: "Find employees with salary > 50000",
      tables: ["employees"],
    },
  ]);
});

router.get("/sample-data", async (req, res) => {
  try {
    const cols = await pool.query(`
      SELECT column_name, data_type
      FROM information_schema.columns
      WHERE table_name='employees'
      ORDER BY ordinal_position;
    `);

    const rows = await pool.query(`SELECT * FROM employees LIMIT 5;`);

    res.json({
      table: "employees",
      columns: cols.rows,
      rows: rows.rows,
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;