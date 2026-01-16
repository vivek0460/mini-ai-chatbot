import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error("Missing OPENAI_API_KEY. Create a .env file with OPENAI_API_KEY=... ");
  process.exit(1);
}

const client = new OpenAI({ apiKey });

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.post("/chat", async (req, res) => {
  try {
    const message = (req.body?.message ?? "").toString().trim();
    if (!message) {
      return res.status(400).json({ error: "message is required" });
    }

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: process.env.SYSTEM_PROMPT || "You are a helpful assistant. Keep answers concise and practical."
        },
        { role: "user", content: message }
      ],
      temperature: Number(process.env.TEMPERATURE ?? 0.7)
    });

    const reply = response?.choices?.[0]?.message?.content ?? "";
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong", details: err?.message || String(err) });
  }
});

const port = Number(process.env.PORT || 5000);
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
