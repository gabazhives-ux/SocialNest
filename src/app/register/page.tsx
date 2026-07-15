"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Key, UserPlus, AlertTriangle } from "lucide-react";
import { registerAction } from "../actions/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const submissionData = new FormData();
    submissionData.append("name", formData.name);
    submissionData.append("email", formData.email);
    submissionData.append("phone", formData.phone);
    submissionData.append("password", formData.password);

    startTransition(async () => {
      const res = await registerAction(null, submissionData);
      if (res.success) {
        // Redirect to dashboard on successful account registration
        router.push("/dashboard");
        router.refresh();
      } else {
        setError(res.error || "An unexpected registration error occurred.");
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
            Create Your Account
          </h2>
          <p className="text-xs text-slate-400">
            Sign up to deposit funds, order SMM services, and purchase digital accounts.
          </p>
        </div>

        {/* Form Card */}
        <div className="glass-panel rounded-2xl p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Error Banner */}
            {error && (
              <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-xs text-red-400">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
                <p className="leading-relaxed">{error}</p>
              </div>
            )}

            {/* Name Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <User size={13} className="text-slate-500" />
                <span>Full Name</span>
              </label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
              />
            </div>

            {/* Email Field */}
            <div className="space-y-1.5">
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

            {/* Phone Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Phone size={13} className="text-slate-500" />
                <span>Phone Number</span>
              </label>
              <input
                type="tel"
                placeholder="+234..."
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Key size={13} className="text-slate-500" />
                <span>Password</span>
              </label>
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
                <span>Registering...</span>
              ) : (
                <>
                  <UserPlus size={15} />
                  <span>Register</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Redirect links */}
        <div className="text-center text-xs text-slate-400 space-y-1">
          <p>
            Already have an account?{" "}
            <Link href="/login" className="font-bold text-brand-emerald hover:underline">
              Log in here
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
