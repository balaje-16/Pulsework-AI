import { Router } from "express";
import User from "../models/User.js";
import { requireRole } from "../middleware/requireAuth.js";

const router = Router();
router.use(requireRole("admin"));

router.get("/users", async (_req, res) => {
  const users = await User.find()
    .select("fullName email role createdAt")
    .sort({ createdAt: -1 })
    .lean();

  return res.json(
    users.map(({ _id, fullName, email, role, createdAt }) => ({
      id: _id.toString(),
      fullName,
      email,
      role,
      createdAt,
    }))
  );
});

router.patch("/users/:id/role", async (req, res) => {
  const { role } = req.body || {};
  if (role !== "user" && role !== "admin") {
    return res.status(400).json({ message: "Role must be user or admin." });
  }

  if (req.params.id === req.userId) {
    return res.status(400).json({ message: "You cannot change your own role." });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { $set: { role } },
    { new: true, runValidators: true }
  );
  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  return res.json({
    user: {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
  });
});

export default router;
