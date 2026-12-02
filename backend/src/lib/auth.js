import { randomBytes } from "node:crypto";
import jwt from "jsonwebtoken";

let jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET must be set in production.");
  }

  jwtSecret = randomBytes(32).toString("hex");
  console.warn(
    "JWT_SECRET is unset; using a temporary development secret. Tokens will expire when the backend restarts."
  );
}

export function createAuthToken(userId) {
  return jwt.sign({ sub: userId }, jwtSecret, { expiresIn: "1d" });
}

export function verifyAuthToken(token) {
  return jwt.verify(token, jwtSecret);
}
