
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Link } from "react-router-dom";
import { ArrowLeft, ClipboardPlus, RotateCcw } from "lucide-react";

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
import { createTask } from "@/lib/api";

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
  const [submissionError, setSubmissionError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // 2. Integrate Zod with React Hook Form
  const {
    register,
    handleSubmit,
    reset,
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

  const onSubmit = async (data) => {
    setSubmissionError("");
    setSubmitted(false);

    try {
      await createTask(data);
      reset();
      setSubmitted(true);
    } catch (error) {
      setSubmissionError(
        error.response?.data?.message ||
          "Unable to create task. Please try again."
      );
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
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>

        {/* Page Heading */}
        <div className="mb-8">
          <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10">
            <ClipboardPlus className="h-6 w-6 text-cyan-400" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            Create New Task
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Add task details and assign responsibility.
          </p>
        </div>

        {/* Task Form Card */}
        <Card className="border-white/10 bg-[#111827] text-white shadow-2xl shadow-black/20">
          <CardHeader>
            <CardTitle className="text-xl text-white">
              Task Information
            </CardTitle>

            <CardDescription className="text-slate-400">
              Complete all required fields to create a task.
            </CardDescription>
          </CardHeader>

          <CardContent>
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
                  onClick={() => reset()}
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
                  Create Task
                </Button>

              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default CreateTaskPage;
