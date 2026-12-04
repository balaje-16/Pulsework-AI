
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ArrowLeft, Hexagon } from "lucide-react";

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
import { loginUser } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");
    setError("");
    setIsSubmitting(true);

    try {
      const { user } = await loginUser({ email, password });
      setUser(user);
      navigate("/dashboard", { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to log in. Please check your details and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-[#090d16] px-5 py-12">
      <Link
        to="/"
        className="absolute left-6 top-6 flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-400"
      >
        <ArrowLeft size={16} />
        Back to home
      </Link>

      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10">
            <Hexagon className="h-7 w-7 text-cyan-400" />
          </div>

          <h1 className="text-2xl font-bold text-white">
            Welcome back
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Sign in to continue to PulseWorks AI
          </p>
        </div>

        <Card className="border-white/10 bg-[#111827] text-white shadow-2xl shadow-black/20">
          <CardHeader className="space-y-2">
            <CardTitle className="text-xl text-white">
              Login to your account
            </CardTitle>
            <CardDescription className="text-slate-400">
              Enter your credentials below.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300">
                  Email address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500 focus-visible:ring-cyan-400"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-300">
                    Password
                  </Label>

                  <button
                    type="button"
                    className="text-xs font-medium text-cyan-400 transition hover:text-cyan-300"
                    onClick={() => alert("Password reset is not connected yet.")}
                  >
                    Forgot password?
                  </button>
                </div>

                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  required
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500 focus-visible:ring-cyan-400"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full bg-cyan-500 font-semibold text-slate-950 hover:bg-cyan-400"
              >
                {isSubmitting ? "Signing in..." : "Login"}
              </Button>
              {error && (
                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>
              )}
            </form>

            <div className="mt-6 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Register
              </Link>
            </div>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-slate-600">
          Secure access to your PulseWorks AI workspace.
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
