
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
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
import { registerUser } from "@/lib/api";

function RegisterPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleRegister(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get("fullName") || "");
    const email = String(formData.get("email") || "");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await registerUser({ fullName, email, password });
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to create your account. Please try again."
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
            Create your account
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Get started with PulseWorks AI
          </p>
        </div>

        <Card className="border-white/10 bg-[#111827] text-white shadow-2xl shadow-black/20">
          <CardHeader className="space-y-2">
            <CardTitle className="text-xl text-white">
              Register
            </CardTitle>
            <CardDescription className="text-slate-400">
              Enter your details to create an account.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-slate-300">
                  Full name
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Your full name"
                  required
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500 focus-visible:ring-cyan-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="registerEmail" className="text-slate-300">
                  Email address
                </Label>
                <Input
                  id="registerEmail"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500 focus-visible:ring-cyan-400"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="registerPassword" className="text-slate-300">
                  Password
                </Label>
                <Input
                  id="registerPassword"
                  name="password"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  minLength={8}
                  required
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500 focus-visible:ring-cyan-400"
                />
                <p className="text-xs text-slate-500">
                  Use at least 8 characters.
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-slate-300">
                  Confirm password
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value);
                    setError("");
                  }}
                  required
                  className="h-11 border-slate-700 bg-[#0c1220] text-white placeholder:text-slate-500 focus-visible:ring-cyan-400"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-400">
                  {error}
                </p>
              )}

              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 w-full bg-cyan-500 font-semibold text-slate-950 hover:bg-cyan-400"
              >
                {isSubmitting ? "Creating account..." : "Create Account"}
              </Button>
            </form>

            <div className="mt-6 border-t border-white/10 pt-6 text-center text-sm text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Login
              </Link>
            </div>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-slate-600">
          Join PulseWorks AI and get started.
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;
