import { Router } from "express";
import aiRateLimiter from "../middleware/aiRateLimiter.js";
import { sanitizeTaskDraft } from "../lib/ai/sanitizeTaskDraft.js";

const router = Router();

router.post("/task-draft", aiRateLimiter, async (req, res) => {
  const { prompt } = req.body || {};
  if (typeof prompt !== "string" || !prompt.trim() || prompt.trim().length > 1000) {
    return res.status(400).json({
      message: "Describe the task in 1 to 1000 characters.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      message: "AI task drafting is not configured. Set GEMINI_API_KEY on the backend.",
    });
  }

  const currentDate = new Date().toISOString().slice(0, 10);
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  let response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "x-goog-api-key": apiKey,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(30000),
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text:
                  "Create a practical task draft from the user's request. Respond only as a JSON object with string fields title, description, assignedEmployee, priority, dueDate, status. Keep title 3-120 chars and description 10-2000 chars. priority must be Low, Medium, or High; status must be Pending, In Progress, or Completed. Use 'Unassigned' when no assignee is specified. dueDate must be YYYY-MM-DD; if no date is specified, choose seven days after the supplied current date. Current date: " +
                  currentDate,
              },
            ],
          },
          contents: [{ parts: [{ text: prompt.trim() }] }],
          generationConfig: {
            temperature: 0.2,
            responseMimeType: "application/json",
            responseSchema: {
              type: "OBJECT",
              properties: {
                title: { type: "STRING" },
                description: { type: "STRING" },
                assignedEmployee: { type: "STRING" },
                priority: {
                  type: "STRING",
                  enum: ["Low", "Medium", "High"],
                },
                dueDate: { type: "STRING" },
                status: {
                  type: "STRING",
                  enum: ["Pending", "In Progress", "Completed"],
                },
              },
              required: [
                "title",
                "description",
                "assignedEmployee",
                "priority",
                "dueDate",
                "status",
              ],
            },
          },
        }),
      }
    );
  } catch (error) {
    console.error("AI provider request failed:", error);
    return res.status(502).json({ message: "Unable to reach the Gemini AI service." });
  }

  if (!response.ok) {
    console.error(`Gemini API returned HTTP ${response.status}.`);
    if (response.status === 401 || response.status === 403) {
      return res.status(502).json({
        message: "Gemini rejected the API key. Check that GEMINI_API_KEY is valid and enabled.",
      });
    }
    if (response.status === 429) {
      return res.status(502).json({
        message: "Gemini API quota or rate limit reached. Check your Google AI Studio project limits.",
      });
    }
    if (response.status === 404) {
      return res.status(502).json({
        message: "Gemini could not find the configured model. Check GEMINI_MODEL; the default is gemini-3.8-flash.",
      });
    }
    if (response.status === 503) {
      return res.status(503).json({
        message: "Gemini is temporarily unavailable. Please try again shortly.",
      });
    }
    return res.status(502).json({ message: "Gemini could not generate a task draft." });
  }

  let result;
  try {
    result = await response.json();
  } catch {
    return res.status(502).json({ message: "Gemini returned an invalid task draft." });
  }

  const draft = sanitizeTaskDraft(result);
  if (!draft) {
    return res.status(502).json({ message: "Gemini returned an invalid task draft." });
  }

  return res.json({ draft });
});

export default router;
