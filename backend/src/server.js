import dotenv from "dotenv";
import mongoose from "mongoose";
import { bootstrapAdmin } from "./lib/bootstrapAdmin.js";
import { fileURLToPath } from "node:url";

dotenv.config({
  path: fileURLToPath(new URL("../.env", import.meta.url)),
});

const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/pulsework";
const port = Number(process.env.PORT || 5000);
const { default: app } = await import("./app.js");

try {
  await mongoose.connect(mongoUri);
  await bootstrapAdmin();
  app.listen(port, () => {
    console.log(`Pulsework API listening on port ${port}`);
  });
} catch (error) {
  console.error("Backend startup failed:", error);
  process.exitCode = 1;
}
