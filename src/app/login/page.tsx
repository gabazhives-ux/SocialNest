"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { LogIn, Key, Mail, Sparkles, AlertTriangle } from "lucide-react";
import { loginAction } from "../actions/auth";

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const submissionData = new FormData();
    submissionData.append("email", formData.email);
    submissionData.append("password", formData.password);

    startTransition(async () => {
      const res = await loginAction(null, submissionData);
      if (res.success) {
        // We stored the user role in the error field as a shortcut for redirection
        const userRole = res.error; 
        if (userRole === "ADMIN") {
          router.push("/admin");
        } else {
          router.push("/dashboard");
        }
        router.refresh();
      } else {
        setError(res.error || "An unexpected error occurred.");
      }
    });
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy-dark px-4 py-12 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md space-y-8 relative z-10 animate-slide-up">
        {/* Logo and Header */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center gap-3 group justify-center">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-brand-emerald/30 bg-brand-navy-light p-1">
              <Image
                src="/img/Logo.jpeg"
                alt="SocialNest Logo"
                fill
                className="object-cover rounded"
              />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white group-hover:text-brand-emerald transition-colors">
              Social<span className="text-brand-emerald">Nest</span>
            </span>
          </Link>
          <h2 className="text-xl font-extrabold text-white sm:text-2xl tracking-tight">
            Log In to Your Account
          </h2>
          <p className="text-xs text-slate-400">
            Enter your credentials to access SMM ordering and account stock.
          </p>
        </div>

        {/* Form Card */}
        <div className="glass-panel rounded-2xl p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Error Banner */}
            {error && (
              <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-xs text-red-400">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                <p className="leading-relaxed">{error}</p>
              </div>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Mail size={13} className="text-slate-500" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                required
                placeholder="email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Key size={13} className="text-slate-500" />
                  <span>Password</span>
                </label>
              </div>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50"
            >
              {isPending ? (
                <span>Logging in...</span>
              ) : (
                <>
                  <LogIn size={15} />
                  <span>Log In</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Register Redirect links */}
        <div className="text-center text-xs text-slate-400 space-y-1">
          <p>
            Don't have an account?{" "}
            <Link href="/register" className="font-bold text-brand-emerald hover:underline">
              Create an account
            </Link>
          </p>
          <p>
            <Link href="/" className="hover:underline hover:text-slate-300">
              &larr; Back to Landing Page
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
