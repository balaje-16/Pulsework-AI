
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle2,
  Plus,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { fetchTasks } from "@/lib/api";
const readableTaskTitles = {
  1: "Prepare project documentation",
  2: "Review pending assignments",
  3: "Update project progress",
  4: "Submit completed project report",
  5: "Organize development tasks",
  6: "Review team feedback",
};

function DashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from the mock API
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      console.error("API Error:", err);

      setError(
        err.response
          ? `Server error: ${err.response.status}`
          : err.message || "Unable to fetch tasks. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch data when the Dashboard loads
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Calculate statistics dynamically
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = tasks.filter((task) => !task.completed).length;

  const stats = [
    {
      title: "Total Tasks",
      value: tasks.length,
      icon: ClipboardList,
      color: "text-cyan-400",
    },
    {
      title: "Pending Tasks",
      value: pendingTasks,
      icon: Clock,
      color: "text-amber-400",
    },
    {
      title: "Completed Tasks",
      value: completedTasks,
      icon: CheckCircle2,
      color: "text-emerald-400",
    },
  ];

  return (
    <main className="min-h-screen bg-[#090d16] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Dashboard Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-cyan-400">
              <LayoutDashboard size={20} />
              <span className="text-sm font-medium">Workspace</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Dashboard
            </h1>

            <p className="mt-2 text-slate-400">
              Overview of your tasks and productivity.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={loadTasks}
              disabled={loading}
              className="border-white/10 text-slate-300"
            >
              <RefreshCw
                size={16}
                className={`mr-2 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </Button>

            <Link to="/create-task">
              <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
                <Plus size={17} className="mr-2" />
                Create New Task
              </Button>
            </Link>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-white/10 bg-[#111827] p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">{stat.title}</p>
                  <Icon className={stat.color} size={22} />
                </div>

                <p className="mt-5 text-3xl font-bold">
                  {loading ? "..." : stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recent Tasks */}
        <section className="mt-10 rounded-xl border border-white/10 bg-[#111827] p-6">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Recent Tasks</h2>
              <p className="mt-1 text-sm text-slate-400">
                Tasks retrieved from the Mock REST API.
              </p>
            </div>

            <ClipboardList className="text-cyan-400" size={23} />
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center gap-3 py-12 text-cyan-400">
              <RefreshCw size={20} className="animate-spin" />
              <p>Fetching tasks from API...</p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="flex flex-col items-center py-12 text-center">
              <AlertCircle size={40} className="mb-4 text-red-400" />

              <h3 className="text-lg font-medium text-red-400">
                Failed to Load Tasks
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                {error}
              </p>

              <Button
                onClick={loadTasks}
                className="mt-5 bg-cyan-500 text-slate-950 hover:bg-cyan-400"
              >
                Try Again
              </Button>
            </div>
          )}

          {/* Success State */}
          {!loading && !error && (
            <div className="space-y-3">
              {tasks.length === 0 ? (
                <p className="py-10 text-center text-slate-400">
                  No tasks found.
                </p>
              ) : (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-white/10 bg-[#090d16] p-4 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="font-medium text-slate-200">
                    {readableTaskTitles[task.id] || task.title}
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                    Original API title: {task.title}
                    </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Task ID: {task.id} | User ID: {task.userId}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                        task.completed
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-amber-400/10 text-amber-400"
                      }`}
                    >
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

        </section>
      </div>
    </main>
  );
}

export default DashboardPage;
