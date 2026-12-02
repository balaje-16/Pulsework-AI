import { Router } from "express";
import Task from "../models/Task.js";

const router = Router();

router.get("/", async (req, res) => {
  const limit = Number(req.query.limit ?? 6);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({ message: "Limit must be an integer from 1 to 100." });
  }

  const tasks = await Task.find({ createdBy: req.userId })
    .sort({ createdAt: -1 })
    .limit(limit);
  return res.json(tasks);
});

router.post("/", async (req, res) => {
  const task = await Task.create({ ...req.body, createdBy: req.userId });
  return res.status(201).json(task);
});

export default router;
