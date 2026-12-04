import bcrypt from "bcryptjs";
import User from "../models/User.js";

const bcryptMaxPasswordBytes = 72;

export async function bootstrapAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email && !password) return;
  if (!email) {
    throw new Error("Set ADMIN_EMAIL when configuring an administrator.");
  }

  const existingAdmin = await User.findOne({ email });
  if (existingAdmin) {
    if (existingAdmin.role !== "admin") {
      console.error(
        "ADMIN_EMAIL already belongs to a non-admin account; verify the account and promote it through a trusted database operation."
      );
    }
    return;
  }

  if (!password) {
    throw new Error("Set ADMIN_PASSWORD to create the configured administrator account.");
  }
  if (
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > bcryptMaxPasswordBytes
  ) {
    throw new Error("ADMIN_PASSWORD must be at least 8 characters and no more than 72 bytes.");
  }

  await User.create({
    fullName: "Pulsework Administrator",
    email,
    passwordHash: await bcrypt.hash(password, 12),
    role: "admin",
  });
  console.log("Bootstrapped the configured Pulsework administrator account.");
}
