import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import {
  authCookieName,
  authCookieOptions,
  createAuthToken,
} from "../lib/auth.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const bcryptMaxPasswordBytes = 72;

router.post("/register", async (req, res) => {
  const { fullName, email, password } = req.body || {};
  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  const normalizedName = fullName.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedName.length < 2 || normalizedName.length > 100) {
    return res.status(400).json({ message: "Name must be between 2 and 100 characters." });
  }
  if (normalizedEmail.length > 254 || !emailPattern.test(normalizedEmail)) {
    return res.status(400).json({ message: "Enter a valid email address." });
  }
  if (normalizedEmail === process.env.ADMIN_EMAIL?.trim().toLowerCase()) {
    return res.status(409).json({
      message: "This account is provisioned by the administrator and cannot be registered publicly.",
    });
  }
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > bcryptMaxPasswordBytes) {
    return res.status(400).json({ message: "Password must be at least 8 characters and no more than 72 bytes." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({
      fullName: normalizedName,
      email: normalizedEmail,
      passwordHash,
    });

    return res.status(201).json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "An account with this email already exists." });
    }
    throw error;
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select(
    "+passwordHash"
  );
  const passwordMatches =
    user && (await bcrypt.compare(password, user.passwordHash));

  if (!passwordMatches) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  res.cookie(authCookieName, createAuthToken(user.id), authCookieOptions());
  return res.json({
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
});

router.get("/me", requireAuth, (req, res) => {
  return res.json({
    user: {
      id: req.user.id,
      fullName: req.user.fullName,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

router.post("/logout", (_req, res) => {
  res.clearCookie(authCookieName, authCookieOptions(true));
  return res.json({ message: "Logged out." });
});

export default router;
