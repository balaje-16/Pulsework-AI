
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  BrainCircuit,
  Activity,
  LockKeyhole,
  Zap,
  Database,
} from "lucide-react";

import Navbar from "../components/Navbar";
import FeatureCard from "../components/FeatureCard";
import { Button } from "@/components/ui/button";

const features = [
  {
    number: "01",
    icon: BrainCircuit,
    title: "AI-Powered Intelligence",
    description:
      "Turn complex workflows into intelligent processes with AI-driven insights and automation.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Security First",
    description:
      "Keep your operations protected with security-focused architecture and controlled access.",
  },
  {
    number: "03",
    icon: Activity,
    title: "Real-Time Monitoring",
    description:
      "Monitor system activity and operational performance through a unified workspace.",
  },
  {
    number: "04",
    icon: LockKeyhole,
    title: "Access Control",
    description:
      "Manage access and protect important resources with a structured authentication experience.",
  },
  {
    number: "05",
    icon: Zap,
    title: "Workflow Automation",
    description:
      "Reduce repetitive work and make everyday operations faster and more consistent.",
  },
  {
    number: "06",
    icon: Database,
    title: "Centralized Workspace",
    description:
      "Bring your tools, information, and workflows together in one organized environment.",
  },
];

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-hidden bg-[#090d16]">
      <Navbar />

      {/* Hero */}
      <section className="relative px-6 pb-28 pt-24 md:pb-36 md:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="relative mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium tracking-wide text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            INTELLIGENCE. AUTOMATION. CONTROL.
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-7xl">
            Work smarter.
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-sky-500 bg-clip-text text-transparent">
              Operate smarter.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            PulseWorks AI brings intelligent automation, operational
            visibility, and secure workflows together in one powerful
            workspace.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              onClick={() => navigate("/register")}
              className="h-12 bg-cyan-500 px-7 font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Get Started <ArrowRight size={18} />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/login")}
              className="h-12 border-slate-700 bg-white/5 px-7 text-white hover:bg-white/10 hover:text-white"
            >
              Sign In
            </Button>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xs tracking-wide text-slate-500">
            <span>INTELLIGENT WORKFLOWS</span>
            <span className="hidden text-slate-700 sm:inline">/</span>
            <span>SECURE OPERATIONS</span>
            <span className="hidden text-slate-700 sm:inline">/</span>
            <span>REAL-TIME VISIBILITY</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-white/5 bg-[#0c1220] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Platform capabilities
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
              Everything you need.
              <br />
              One intelligent workspace.
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              A connected platform designed to simplify operations,
              strengthen security, and help teams focus on meaningful work.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard key={feature.number} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-10 rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-cyan-950/40 to-slate-900/40 p-8 md:flex-row md:p-14">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Built for what comes next
            </p>

            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Make your next move a smarter one.
            </h2>

            <p className="mt-5 leading-7 text-slate-400">
              Bring your workflows together and explore a more intelligent
              way to manage your operations.
            </p>
          </div>

          <Button
            size="lg"
            onClick={() => navigate("/register")}
            className="shrink-0 bg-cyan-500 text-slate-950 hover:bg-cyan-400"
          >
            Create Account <ArrowRight size={18} />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} PulseWorks AI. All rights reserved.
          </span>

          <span className="text-slate-600">
            Intelligence meets execution.
          </span>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
