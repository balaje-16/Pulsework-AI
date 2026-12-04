import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import authRouter from "./routes/auth.js";
import adminRouter from "./routes/admin.js";
import aiRouter from "./routes/ai.js";
import tasksRouter from "./routes/tasks.js";
import { requireAuth } from "./middleware/requireAuth.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json({ limit: "20kb" }));

app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  return res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "database unavailable",
  });
});
app.use("/api/auth", authRouter);
app.use("/api/tasks", requireAuth, tasksRouter);
app.use("/api/admin", requireAuth, adminRouter);
app.use("/api/ai", requireAuth, aiRouter);

app.use((_req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((error, _req, res, _next) => {
  if (error.name === "UnexpectedResponse" && Number.isInteger(error.http_code)) {
    console.error("Cloudinary upload failed:", error);
    const message =
      error.http_code === 403
        ? "Cloudinary denied the upload (403). Verify the active API key/secret pair and that uploads are allowed for this account."
        : `Cloudinary upload failed with status ${error.http_code}.`;
    return res.status(502).json({ message });
  }

  if (error.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ message: "Image must be 5 MB or smaller." });
  }

  if (
    (typeof error.code === "string" && error.code.startsWith("LIMIT_")) ||
    error.statusCode === 400
  ) {
    return res.status(400).json({ message: error.message });
  }

  if (error instanceof SyntaxError && "body" in error) {
    return res.status(400).json({ message: "Request body must be valid JSON." });
  }

  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: error.message });
  }

  console.error(error);
  return res.status(500).json({ message: "Internal server error." });
});

export default app;
