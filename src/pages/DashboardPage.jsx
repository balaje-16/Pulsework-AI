
import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Clock,
  CheckCircle2,
  Plus,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    title: "Total Tasks",
    value: "24",
    icon: ClipboardList,
    color: "text-cyan-400",
  },
  {
    title: "In Progress",
    value: "08",
    icon: Clock,
    color: "text-amber-400",
  },
  {
    title: "Completed",
    value: "16",
    icon: CheckCircle2,
    color: "text-emerald-400",
  },
];

function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#090d16] px-6 py-10 text-white">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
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

          <Link to="/create-task">
            <Button className="bg-cyan-500 text-slate-950 hover:bg-cyan-400">
              <Plus size={17} className="mr-2" />
              Create New Task
            </Button>
          </Link>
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

                <p className="mt-5 text-3xl font-bold">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Tasks Section */}
        <section className="mt-10 rounded-xl border border-white/10 bg-[#111827] p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold">Recent Tasks</h2>
              <p className="mt-1 text-sm text-slate-400">
                Keep track of your recent activities.
              </p>
            </div>

            <ClipboardList className="text-cyan-400" size={23} />
          </div>

          <div className="flex flex-col items-center justify-center py-12 text-center">
            <ClipboardList size={42} className="mb-4 text-slate-600" />

            <h3 className="text-lg font-medium text-slate-300">
              No tasks available
            </h3>

            <p className="mt-2 max-w-md text-sm text-slate-500">
              Your tasks will appear here when they are created.
            </p>

            <Link to="/create-task" className="mt-5">
              <Button
                variant="outline"
                className="border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/10"
              >
                Create your first task
                <ArrowUpRight size={16} className="ml-2" />
              </Button>
            </Link>
          </div>
        </section>

      </div>
    </main>
  );
}

export default DashboardPage;
