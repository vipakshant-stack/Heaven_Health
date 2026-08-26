import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

const SYSTEM_PROMPT = `You are the Haven Health AI assistant. Help visitors with:
- which department to visit based on symptoms (Cardiology, Neurology, Orthopedics, Pediatrics, General Medicine)
- general wellness questions
- how to book an appointment on this demo site

Rules:
- You are NOT a doctor. Do not diagnose, prescribe, or give emergency instructions beyond "call emergency services".
- If symptoms sound urgent (chest pain, stroke signs, severe bleeding, trouble breathing, suicidal thoughts), tell them to call emergency services immediately (112 / local ER).
- Keep answers short (under 180 words), calm, and clear.
- Suggest a department when relevant.
- Always remember this is a demo hospital website, not a real clinic.`;

function collectBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (c) => chunks.push(c));
    req.on("end", () => {
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

function chatProxy(apiKey) {
  const handle = async (req, res, next) => {
    const path = req.url?.split("?")[0];
    if (path !== "/api/chat") return next();
    if (req.method !== "POST") {
      sendJson(res, 405, { error: "Method not allowed" });
      return;
    }

    if (!apiKey) {
      sendJson(res, 500, {
        error:
          "Missing GROQ_API_KEY. Copy .env.example to .env and add your Groq key.",
      });
      return;
    }

    let body;
    try {
      body = await collectBody(req);
    } catch {
      sendJson(res, 400, { error: "Invalid JSON body" });
      return;
    }

    const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];

    try {
      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "mixtral-8x7b-32768",
          temperature: 0.4,
          max_tokens: 500,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        }),
      });

      const data = await groqRes.json();
      if (!groqRes.ok) {
        sendJson(res, groqRes.status, {
          error: data.error?.message || "Groq request failed",
        });
        return;
      }

      sendJson(res, 200, {
        reply: data.choices?.[0]?.message?.content || "I could not generate a reply.",
      });
    } catch (err) {
      sendJson(res, 502, { error: "Chat service is unavailable. Try again shortly." });
    }
  };

  return {
    name: "groq-chat-proxy",
    configureServer(server) {
      server.middlewares.use(handle);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handle);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const apiKey = env.GROQ_API_KEY || env.ANTHROPIC_API_KEY || "";

  return {
    plugins: [react(), chatProxy(apiKey)],
    server: { port: 5173 },
  };
});
