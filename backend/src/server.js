import dotenv from "dotenv";
import mongoose from "mongoose";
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
  app.listen(port, () => {
    console.log(`Pulsework API listening on port ${port}`);
  });
} catch (error) {
  console.error("Unable to connect to MongoDB:", error);
  process.exitCode = 1;
}
