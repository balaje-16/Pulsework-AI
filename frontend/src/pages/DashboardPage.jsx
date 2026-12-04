
import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle2,
  Plus,
  RefreshCw,
  AlertCircle,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { deleteTask, fetchTasks } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

function DashboardPage() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [taskActionMessage, setTaskActionMessage] = useState("");
  const [taskActionError, setTaskActionError] = useState("");
  const [deletingTaskId, setDeletingTaskId] = useState(null);
  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    setLogoutError("");
    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (requestError) {
      setLogoutError(
        requestError.response?.data?.message || "Unable to log out. Please try again."
      );
    }
  };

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

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) {
      return;
    }

    setTaskActionMessage("");
    setTaskActionError("");
    setDeletingTaskId(task.id);

    try {
      const result = await deleteTask(task.id);
      setTasks((currentTasks) =>
        currentTasks.filter((currentTask) => currentTask.id !== task.id)
      );
      if (result.warning) {
        setTaskActionError(result.warning);
      } else {
        setTaskActionMessage(result.message || "Task deleted.");
      }
    } catch (deleteError) {
      setTaskActionError(
        deleteError.response?.data?.message ||
          "Unable to delete task. Please try again."
      );
    } finally {
      setDeletingTaskId(null);
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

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

          <div className="flex flex-wrap gap-3">
            {user?.role === "admin" && (
              <Link to="/admin">
                <Button variant="outline" className="border-white/10 text-slate-300">
                  Manage Users
                </Button>
              </Link>
            )}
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
            <Button
              variant="outline"
              onClick={handleLogout}
              className="border-white/10 text-slate-300"
            >
              Log out
            </Button>
          </div>
        </div>

        {logoutError && (
          <p className="mb-5 text-sm text-red-400" role="alert">
            {logoutError}
          </p>
        )}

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
                Tasks stored in your MongoDB database.
              </p>
            </div>

            <ClipboardList className="text-cyan-400" size={23} />
          </div>

          {taskActionMessage && (
            <p className="mb-4 text-sm text-emerald-400" role="status">
              {taskActionMessage}
            </p>
          )}
          {taskActionError && (
            <p className="mb-4 text-sm text-red-400" role="alert">
              {taskActionError}
            </p>
          )}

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
                        {task.title}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {task.assignedEmployee} · {task.priority} priority
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Due {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                      {task.attachment?.url && (
                        <a
                          href={task.attachment.url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300"
                        >
                          <img
                            src={task.attachment.url}
                            alt=""
                            className="h-10 w-10 rounded object-cover"
                          />
                          View attachment
                        </a>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`w-fit rounded-full px-3 py-1 text-xs font-medium ${
                          task.status === "Completed"
                            ? "bg-emerald-400/10 text-emerald-400"
                            : task.status === "In Progress"
                              ? "bg-cyan-400/10 text-cyan-400"
                              : "bg-amber-400/10 text-amber-400"
                        }`}
                      >
                        {task.status}
                      </span>
                      <Link
                        to={`/tasks/${task.id}/edit`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border border-slate-700 px-2.5 text-xs text-slate-300 transition hover:bg-white/5 hover:text-white"
                      >
                        <Pencil size={14} />
                        Edit
                      </Link>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        disabled={deletingTaskId === task.id}
                        onClick={() => handleDelete(task)}
                      >
                        <Trash2 size={14} />
                        {deletingTaskId === task.id ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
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
