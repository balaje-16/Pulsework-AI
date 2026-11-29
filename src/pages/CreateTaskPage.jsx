
import { useForm } from "react-hook-form";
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

function CreateTaskPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      description: "",
      assignedEmployee: "",
      priority: "Medium",
      dueDate: "",
      status: "Pending",
    },
  });

  const onSubmit = (data) => {
    console.log("New Task Submitted:", data);
    alert("Task created successfully! Check the console.");
    reset();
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
            <form
              onSubmit={handleSubmit(onSubmit)}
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
                  {...register("title", {
                    required: "Task title is required.",
                    minLength: {
                      value: 3,
                      message: "Title must contain at least 3 characters.",
                    },
                  })}
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500"
                />

                {errors.title && (
                  <p className="text-sm text-red-400">
                    {errors.title.message}
                  </p>
                )}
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
                  {...register("description", {
                    required: "Description is required.",
                    minLength: {
                      value: 10,
                      message: "Description must contain at least 10 characters.",
                    },
                  })}
                  className="w-full resize-y rounded-md border border-slate-700 bg-[#0c1220] px-3 py-2 text-sm text-white placeholder:text-slate-500 outline-none transition focus:ring-2 focus:ring-cyan-400"
                />

                {errors.description && (
                  <p className="text-sm text-red-400">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">

                {/* Assigned Employee */}
                <div className="space-y-2">
                  <Label htmlFor="assignedEmployee" className="text-slate-300">
                    Assigned Employee *
                  </Label>

                  <select
                    id="assignedEmployee"
                    {...register("assignedEmployee", {
                      required: "Please select an employee.",
                    })}
                    className="h-11 w-full rounded-md border border-slate-700 bg-[#0c1220] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="">Select employee</option>
                    <option value="Arun">Arun</option>
                    <option value="Priya">Priya</option>
                    <option value="Rahul">Rahul</option>
                    <option value="Sneha">Sneha</option>
                  </select>

                  {errors.assignedEmployee && (
                    <p className="text-sm text-red-400">
                      {errors.assignedEmployee.message}
                    </p>
                  )}
                </div>

                {/* Priority */}
                <div className="space-y-2">
                  <Label htmlFor="priority" className="text-slate-300">
                    Priority
                  </Label>

                  <select
                    id="priority"
                    {...register("priority")}
                    className="h-11 w-full rounded-md border border-slate-700 bg-[#0c1220] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                {/* Due Date */}
                <div className="space-y-2">
                  <Label htmlFor="dueDate" className="text-slate-300">
                    Due Date *
                  </Label>

                  <Input
                    id="dueDate"
                    type="date"
                    {...register("dueDate", {
                      required: "Please select a due date.",
                    })}
                    className="h-11 border-slate-700 bg-[#0c1220] text-white"
                  />

                  {errors.dueDate && (
                    <p className="text-sm text-red-400">
                      {errors.dueDate.message}
                    </p>
                  )}
                </div>

                {/* Task Status */}
                <div className="space-y-2">
                  <Label htmlFor="status" className="text-slate-300">
                    Task Status
                  </Label>

                  <select
                    id="status"
                    {...register("status")}
                    className="h-11 w-full rounded-md border border-slate-700 bg-[#0c1220] px-3 text-sm text-white outline-none focus:ring-2 focus:ring-cyan-400"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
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
