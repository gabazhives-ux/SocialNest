"use client";

import { useState, useTransition } from "react";
import { User as UserIcon, Mail, Phone, Shield, Calendar, Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { updatePasswordAction } from "@/app/actions/profile";

interface UserProfile {
  name: string;
  email: string;
  phone: string | null;
  role: string;
  createdAt: Date;
}

interface ProfileClientProps {
  user: UserProfile;
}

export default function ProfileClient({ user }: ProfileClientProps) {
  const [isPending, startTransition] = useTransition();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    const formData = new FormData();
    formData.append("currentPassword", currentPassword);
    formData.append("newPassword", newPassword);
    formData.append("confirmPassword", confirmPassword);

    startTransition(async () => {
      const res = await updatePasswordAction(null, formData);
      if (res.success) {
        setSuccess("Password updated successfully.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setError(res.error || "Failed to update password.");
      }
    });
  };

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">My Profile</h1>
        <p className="text-slate-400 text-sm">
          Manage your account profile parameters and update login password security credentials.
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{error}</p>
        </div>
      )}

      {success && (
        <div className="flex items-start gap-3 rounded-lg border border-brand-emerald/20 bg-brand-emerald/10 p-4 text-sm text-brand-emerald">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          <p className="leading-relaxed">{success}</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Profile Card details */}
        <div className="lg:col-span-5 bg-brand-navy-light border border-white/5 p-6 rounded-2xl space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <UserIcon size={18} className="text-brand-emerald" />
            <span>Profile Details</span>
          </h3>

          <p className="text-xs text-slate-400">
            Below is your current account metadata. To change your email or phone number, please contact customer support.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                <UserIcon size={16} />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Full Name</p>
                <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                <Mail size={16} />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Email Address</p>
                <p className="text-sm font-semibold text-white truncate">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                <Phone size={16} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Phone Number</p>
                <p className="text-sm font-semibold text-white">{user.phone || "Not provided"}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                <Calendar size={16} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Member Since</p>
                <p className="text-sm font-semibold text-white">
                  {new Date(user.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                <Shield size={16} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Account Role</p>
                <span className="inline-block rounded bg-brand-emerald/10 border border-brand-emerald/20 px-2.5 py-0.5 text-xs font-bold text-brand-emerald">
                  {user.role}
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 text-xs text-slate-500 leading-relaxed">
            Note: User profiles are automatically checked server-side to guarantee integrity.
          </div>
        </div>

        {/* Password Reset Form */}
        <div className="lg:col-span-7 bg-brand-navy-light border border-white/5 p-6 rounded-2xl">
          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Lock size={18} className="text-brand-emerald" />
              <span>Change Password</span>
            </h3>

            {/* Current Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Current Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald"
              />
            </div>

            {/* New Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                New Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald"
              />
            </div>

            {/* Confirm New Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald"
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isPending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50"
            >
              {isPending ? <span>Updating Password...</span> : <span>Update Password</span>}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
