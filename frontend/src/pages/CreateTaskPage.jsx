
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ClipboardPlus, RotateCcw, Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  createTask,
  fetchTask,
  generateTaskDraft,
  updateTask,
} from "@/lib/api";

// 1. Define Zod validation schema
const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Task title is required.")
    .min(3, "Title must contain at least 3 characters."),

  description: z
    .string()
    .trim()
    .min(1, "Description is required.")
    .min(10, "Description must contain at least 10 characters."),

  assignedEmployee: z
    .string()
    .trim()
    .min(1, "Please enter an employee name."),

  priority: z.enum(["Low", "Medium", "High"], {
    message: "Please select a priority.",
  }),

  dueDate: z
    .string()
    .min(1, "Please select a due date.")
    .refine((value) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

      const [year, month, day] = value.split("-").map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));

      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      );
    }, "Please enter a valid due date."),

  status: z.enum(["Pending", "In Progress", "Completed"], {
    message: "Please select a task status.",
  }),
});

function CreateTaskPage() {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(taskId);
  const [submissionError, setSubmissionError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [attachmentError, setAttachmentError] = useState("");
  const [fileInputKey, setFileInputKey] = useState(0);
  const [taskLoading, setTaskLoading] = useState(isEditing);
  const [editValues, setEditValues] = useState(null);
  const [existingAttachment, setExistingAttachment] = useState(null);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiError, setAiError] = useState("");
  const [aiNotice, setAiNotice] = useState("");
  const [generatingDraft, setGeneratingDraft] = useState(false);

  // 2. Integrate Zod with React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      assignedEmployee: "",
      priority: "",
      dueDate: "",
      status: "",
    },
  });

  useEffect(() => {
    if (!taskId) return undefined;

    let active = true;
    const loadTask = async () => {
      try {
        const task = await fetchTask(taskId);
        const values = {
          title: task.title,
          description: task.description,
          assignedEmployee: task.assignedEmployee,
          priority: task.priority,
          dueDate: task.dueDate.slice(0, 10),
          status: task.status,
        };

        if (active) {
          setEditValues(values);
          setExistingAttachment(task.attachment?.url ? task.attachment : null);
          reset(values);
        }
      } catch (error) {
        if (active) {
          setSubmissionError(
            error.response?.data?.message || "Unable to load this task."
          );
        }
      } finally {
        if (active) setTaskLoading(false);
      }
    };

    loadTask();
    return () => {
      active = false;
    };
  }, [taskId, reset]);

  const resetTaskForm = () => {
    reset();
    setAttachment(null);
    setAttachmentError("");
    setFileInputKey((key) => key + 1);
    setSubmitted(false);
  };

  const handleReset = () => {
    if (isEditing && editValues) {
      reset(editValues);
      setSubmissionError("");
      return;
    }

    resetTaskForm();
  };

  const onAttachmentChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (file && file.size > 5 * 1024 * 1024) {
      setAttachment(null);
      setAttachmentError("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setAttachment(file);
    setAttachmentError("");
  };

  const onSubmit = async (data) => {
    setSubmissionError("");
    setSubmitted(false);
    setAttachmentError("");

    try {
      if (isEditing) {
        await updateTask(taskId, data);
        navigate("/dashboard");
        return;
      }

      await createTask(data, attachment);
      resetTaskForm();
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message ||
          "Unable to create task. Please try again."
      );
    }
  };

  const handleGenerateDraft = async (event) => {
    event.preventDefault();
    setAiError("");
    setAiNotice("");
    setGeneratingDraft(true);

    try {
      const draft = await generateTaskDraft(aiPrompt);
      Object.entries(draft).forEach(([field, value]) => {
        setValue(field, value, { shouldDirty: true, shouldValidate: true });
      });
      setAiNotice("Draft generated. Review the fields before saving.");
    } catch (requestError) {
      setAiError(
        requestError.response?.data?.message ||
          "Unable to generate a task draft. Please try again."
      );
    } finally {
      setGeneratingDraft(false);
    }
  };

  // Reusable error message
  const ErrorMessage = ({ error }) => {
    if (!error) return null;

    return (
      <p className="text-sm text-red-400" role="alert">
        {error.message}
      </p>
    );
  };

  return (
    <main className="min-h-screen bg-[#090d16] px-5 py-10 text-white md:px-8">
      <div className="mx-auto max-w-3xl">

        {/* Back Navigation */}
        <Link
          to={isEditing ? "/dashboard" : "/"}
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
        >
          <ArrowLeft size={16} />
          {isEditing ? "Back to dashboard" : "Back to home"}
        </Link>

        {/* Page Heading */}
        <div className="mb-8">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
            <ClipboardPlus className="h-6 w-6 text-cyan-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            {isEditing ? "Edit Task" : "Create New Task"}
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            {isEditing
              ? "Update task details and assignment."
              : "Add task details and assign responsibility."}
          </p>
        </div>

        {/* Task Form Card */}
        <Card className="border-white/10 bg-[#111827] text-white shadow-2xl shadow-black/20">
          <CardHeader>
            <CardTitle className="text-xl text-white">
              {isEditing ? "Edit Task Information" : "Task Information"}
            </CardTitle>

            <CardDescription className="text-slate-400">
              {isEditing
                ? "Update the fields below and save your changes."
                : "Complete all required fields to create a task."}
            </CardDescription>
          </CardHeader>

          <CardContent>
            {taskLoading ? (
              <p className="py-8 text-center text-slate-400">Loading task...</p>
            ) : isEditing && !editValues ? (
              <p className="text-sm text-red-400" role="alert">
                {submissionError || "Unable to load this task."}
              </p>
            ) : (
              <>
            {!isEditing && (
              <form
                onSubmit={handleGenerateDraft}
                className="mb-7 rounded-lg border border-cyan-400/20 bg-cyan-400/5 p-4"
              >
                <div className="mb-3 flex items-center gap-2 text-cyan-300">
                  <Sparkles size={17} />
                  <h3 className="font-medium">Draft with AI</h3>
                </div>
                <label
                  htmlFor="aiPrompt"
                  className="mb-2 block text-sm text-slate-300"
                >
                  Describe what needs to get done
                </label>
                <textarea
                  id="aiPrompt"
                  value={aiPrompt}
                  onChange={(event) => setAiPrompt(event.target.value)}
                  rows={3}
                  maxLength={1000}
                  placeholder="For example: Prepare a launch checklist for the new customer portal by next Friday."
                  required
                  className="w-full resize-y rounded-md border border-slate-700 bg-[#0c1220] px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    AI suggestions can be inaccurate; review before saving.
                  </span>
                  <Button
                    type="submit"
                    disabled={generatingDraft || !aiPrompt.trim()}
                    className="bg-cyan-500 text-slate-950 hover:bg-cyan-400"
                  >
                    <Sparkles size={15} />
                    {generatingDraft ? "Generating..." : "Generate draft"}
                  </Button>
                </div>
                {aiError && (
                  <p className="mt-3 text-sm text-red-400" role="alert">
                    {aiError}
                  </p>
                )}
                {aiNotice && (
                  <p className="mt-3 text-sm text-emerald-400" role="status">
                    {aiNotice}
                  </p>
                )}
              </form>
            )}
            {submissionError && (
              <p className="mb-5 text-sm text-red-400" role="alert">
                {submissionError}
              </p>
            )}
            {submitted && (
              <p className="mb-5 text-sm text-emerald-400" role="status">
                Task created successfully.
              </p>
            )}
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-6"
            >

              {/* Task Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-slate-300">
                  Task Title *
                </Label>

                <Input
                  id="title"
                  type="text"
                  placeholder="Enter task title"
                  aria-invalid={!!errors.title}
                  {...register("title")}
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500"
                />

                <ErrorMessage error={errors.title} />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-slate-300">
                  Description *
                </Label>

                <textarea
                  id="description"
                  rows={4}
                  placeholder="Describe the task..."
                  aria-invalid={!!errors.description}
                  {...register("description")}
                  className="w-full resize-y rounded-md border border-slate-700 bg-[#0c1220] px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none transition focus:ring-2 focus:ring-cyan-400"
                />

                <ErrorMessage error={errors.description} />
              </div>

              {isEditing ? (
                <div className="space-y-2">
                  <Label className="text-slate-300">Image Attachment</Label>
                  {existingAttachment ? (
                    <a
                      href={existingAttachment.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                    >
                      <img
                        src={existingAttachment.url}
                        alt=""
                        className="h-10 w-10 rounded object-cover"
                      />
                      View current attachment
                    </a>
                  ) : (
                    <p className="text-sm text-slate-500">
                      No image attached.
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  <Label htmlFor="attachment" className="text-slate-300">
                    Image Attachment (optional)
                  </Label>
                  <Input
                    key={fileInputKey}
                    id="attachment"
                    type="file"
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={onAttachmentChange}
                    className="border-slate-700 bg-[#0c1220] text-white file:mr-3 file:rounded file:bg-slate-700 file:px-3 file:text-slate-200"
                  />
                  <p className="text-xs text-slate-500">
                    JPEG, PNG, GIF, or WebP. Maximum size: 5 MB.
                  </p>
                  {attachment && (
                    <p className="text-sm text-slate-300">
                      Selected: {attachment.name}
                    </p>
                  )}
                  {attachmentError && (
                    <p className="text-sm text-red-400" role="alert">
                      {attachmentError}
                    </p>
                  )}
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2">

                {/* Assigned Employee */}
                <div className="space-y-2">
                  <Label htmlFor="assignedEmployee" className="text-slate-300">
                    Assigned Employee *
                  </Label>

                  <Input
                    id="assignedEmployee"
                    type="text"
                    placeholder="Enter employee name"
                    aria-invalid={!!errors.assignedEmployee}
                    {...register("assignedEmployee")}
                    className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500"
                  />

                  <ErrorMessage error={errors.assignedEmployee} />
                </div>

                {/* Priority */}
                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-slate-300">
                    Priority *
                  </Label>

                  <select
                    id="priority"
                    aria-invalid={!!errors.priority}
                    {...register("priority")}
                    className="h-11 w-full rounded-md border border-slate-700 bg-[#0c1220] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="">Select priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>

                  <ErrorMessage error={errors.priority} />
                </div>

                {/* Due Date */}
                <div className="space-y-2">
                  <Label htmlFor="dueDate" className="text-slate-300">
                    Due Date *
                  </Label>

                  <Input
                    id="dueDate"
                    type="date"
                    aria-invalid={!!errors.dueDate}
                    {...register("dueDate")}
                    className="h-11 border-slate-700 bg-[#0c1220] text-white"
                  />

                  <ErrorMessage error={errors.dueDate} />
                </div>

                {/* Task Status */}
                <div className="space-y-2">
                  <Label htmlFor="status" className="text-slate-300">
                    Task Status *
                  </Label>

                  <select
                    id="status"
                    aria-invalid={!!errors.status}
                    {...register("status")}
                    className="h-11 w-full rounded-md border border-slate-700 bg-[#0c1220] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="">Select status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>

                  <ErrorMessage error={errors.status} />
                </div>

              </div>

              {/* Form Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:justify-end">

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="border-slate-700 bg-transparent text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  <RotateCcw size={16} />
                  Reset
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-cyan-500 font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  <ClipboardPlus size={16} />
                  {isEditing ? "Save Changes" : "Create Task"}
                </Button>

              </div>
            </form>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default CreateTaskPage;
