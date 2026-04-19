require("dotenv").config();
const express = require("express");
const Database = require("better-sqlite3");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new Database("history.db");
db.exec(`
  CREATE TABLE IF NOT EXISTS queries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    symptoms TEXT NOT NULL,
    response TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.post("/api/check", async (req, res) => {
  const { symptoms } = req.body;
  if (!symptoms || symptoms.trim().length < 3) {
    return res.status(400).json({ error: "Please describe your symptoms." });
  }

  const prompt = `You are a knowledgeable medical information assistant. Your role is to help users understand possible conditions related to their symptoms for EDUCATIONAL PURPOSES ONLY.

Always:
1. List 2-4 possible conditions with brief explanations
2. Suggest practical next steps (rest, hydration, OTC options)
3. Clearly indicate when professional medical help is needed
4. End every response with this exact disclaimer: "⚠️ DISCLAIMER: This information is for educational purposes only and does not constitute medical advice. Always consult a qualified healthcare professional for diagnosis and treatment."

Format your response as clean, readable text with clear sections. Use simple language.

Based on these symptoms, suggest possible conditions and next steps:
Symptoms: ${symptoms.trim()}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 1000 }
        })
      }
    );

    const data = await response.json();
    if (data.error) throw new Error(data.error.message);

    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!responseText) throw new Error("Empty response from Gemini.");

    db.prepare("INSERT INTO queries (symptoms, response) VALUES (?, ?)").run(
      symptoms.trim(), responseText
    );

    res.json({ result: responseText });
  } catch (err) {
    console.error("Gemini API error:", err);
    res.status(500).json({ error: "Failed to analyze symptoms. Please try again." });
  }
});

app.get("/api/history", (req, res) => {
  const rows = db
    .prepare("SELECT id, symptoms, response, created_at FROM queries ORDER BY created_at DESC LIMIT 10")
    .all();
  res.json(rows);
});

app.delete("/api/history/:id", (req, res) => {
  db.prepare("DELETE FROM queries WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
