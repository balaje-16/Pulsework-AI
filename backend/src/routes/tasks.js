import { Router } from "express";
import multer from "multer";
import Task from "../models/Task.js";
import { deleteTaskImage, uploadTaskImage } from "../lib/cloudinary.js";

const router = Router();
const allowedImageTypes = new Set([
  "image/gif",
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const taskImageUpload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1,
    fields: 6,
  },
  fileFilter(_req, file, callback) {
    if (!allowedImageTypes.has(file.mimetype)) {
      const error = new Error("Attachment must be a JPEG, PNG, GIF, or WebP image.");
      error.statusCode = 400;
      callback(error);
      return;
    }

    callback(null, true);
  },
});
const editableFields = [
  "title",
  "description",
  "assignedEmployee",
  "priority",
  "dueDate",
  "status",
];

function taskScope(req) {
  return req.user.role === "admin" ? {} : { createdBy: req.userId };
}

router.get("/", async (req, res) => {
  const limit = Number(req.query.limit ?? 6);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({ message: "Limit must be an integer from 1 to 100." });
  }

  const tasks = await Task.find(taskScope(req))
    .sort({ createdAt: -1 })
    .limit(limit);
  return res.json(tasks);
});

router.get("/:id", async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    ...taskScope(req),
  });
  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.json(task);
});

router.post("/", taskImageUpload.single("attachment"), async (req, res) => {
  let uploadedImage;

  try {
    if (req.file) {
      uploadedImage = await uploadTaskImage(req.file.buffer);
    }

    const taskData = { ...req.body };
    delete taskData.attachment;

    const task = await Task.create({
      ...taskData,
      ...(uploadedImage && {
        attachment: {
          url: uploadedImage.secure_url,
          publicId: uploadedImage.public_id,
        },
      }),
      createdBy: req.userId,
    });

    return res.status(201).json(task);
  } catch (error) {
    if (uploadedImage?.public_id) {
      try {
        await deleteTaskImage(uploadedImage.public_id);
      } catch (cleanupError) {
        console.error(
          "Unable to remove uploaded task image after task creation failed:",
          cleanupError
        );
      }
    }

    throw error;
  }
});

router.patch("/:id", async (req, res) => {
  const body = req.body || {};
  const updates = Object.fromEntries(
    editableFields
      .filter((field) => Object.hasOwn(body, field))
      .map((field) => [field, body[field]])
  );
  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: "No task fields provided to update." });
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, ...taskScope(req) },
    { $set: updates },
    { new: true, runValidators: true }
  );
  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  return res.json(task);
});

router.delete("/:id", async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    ...taskScope(req),
  });
  if (!task) {
    return res.status(404).json({ message: "Task not found." });
  }

  let warning;
  if (task.attachment?.publicId) {
    try {
      await deleteTaskImage(task.attachment.publicId);
    } catch (error) {
      console.error("Task was deleted, but its Cloudinary image cleanup failed:", error);
      warning =
        "Task deleted, but its image could not be removed from Cloudinary.";
    }
  }

  return res.json({ message: "Task deleted.", warning });
});

export default router;
