const router = require("express").Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ✅ Use available model from your ListModels output
const MODEL = "models/gemini-2.5-flash";

router.post("/", async (req, res) => {
  try {
    const { question, userQuery } = req.body;

    const model = genAI.getGenerativeModel({ model: MODEL });

    const prompt = `
You are a SQL tutor.

STRICT RULES:
- Do NOT provide the full final SQL query.
- Do NOT provide a complete solution.
- Give only hints (max 3 bullet points).
- If the student's query has mistakes, point out what to fix (without writing the final query).

Question:
${question || ""}

Student Query:
${userQuery || ""}

Return only hints as bullet points:
`;

    const result = await model.generateContent(prompt);
    const hint = result.response.text();

    res.json({ hint, usedModel: MODEL });
  } catch (err) {
    console.error("Gemini error:", err);
    res.status(500).json({
      hint: "Hint service temporarily unavailable",
    });
  }
});

module.exports = router;