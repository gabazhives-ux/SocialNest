"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  ShieldAlert, 
  CheckCircle2, 
  AlertCircle, 
  UserX, 
  UserCheck, 
  Shield, 
  User
} from "lucide-react";
import { blockUserAction, unblockUserAction } from "@/app/actions/admin";

interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  walletBalance: number;
  status: string;
  createdAt: Date;
}

interface AdminUsersClientProps {
  users: UserProfile[];
  currentUserId: number;
}

export default function AdminUsersClient({ users, currentUserId }: AdminUsersClientProps) {
  const router = useRouter();
  
  const [togglePendingId, setTogglePendingId] = useState<number | null>(null);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Feedback states
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [_, startTransition] = useTransition();

  const handleBlockUser = (id: number) => {
    if (!confirm("Are you sure you want to suspend this user's account? They will be locked out of their dashboard immediately.")) {
      return;
    }

    setError(null);
    setSuccess(null);
    setTogglePendingId(id);

    startTransition(async () => {
      const res = await blockUserAction(id);
      setTogglePendingId(null);
      if (res.success) {
        setSuccess("User account suspended successfully.");
        router.refresh();
      } else {
        setError(res.error || "Failed to suspend user.");
      }
    });
  };

  const handleUnblockUser = (id: number) => {
    setError(null);
    setSuccess(null);
    setTogglePendingId(id);

    startTransition(async () => {
      const res = await unblockUserAction(id);
      setTogglePendingId(null);
      if (res.success) {
        setSuccess("User account access restored successfully.");
        router.refresh();
      } else {
        setError(res.error || "Failed to restore user access.");
      }
    });
  };

  // Filter users
  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.phone && u.phone.includes(q))
    );
  });

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Banners */}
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

      {/* Users Master Table Container */}
      <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-6">
        
        {/* Search header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <Shield className="text-brand-emerald h-5 w-5" />
            <span>User Accounts Administrator Directory</span>
          </h3>

          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search by name, email, phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
            />
          </div>
        </div>

        {/* Directory table */}
        {filteredUsers.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            {users.length === 0 ? "No registered users on the system." : "No matching profiles found."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-300">
              <thead className="bg-brand-navy-dark/50 text-slate-400 border-b border-white/5">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">User details</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Phone</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Wallet Balance</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Registered</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider text-right">Access Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredUsers.map((u) => {
                  const isCurrent = u.id === currentUserId;
                  const isActive = u.status === "ACTIVE";
                  const isAdmin = u.role === "ADMIN";

                  return (
                    <tr key={u.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4">
                        <div className="space-y-0.5">
                          <p className="font-semibold text-white flex items-center gap-1">
                            <User size={10} className="text-slate-400" />
                            <span>{u.name}</span>
                            {isCurrent && (
                              <span className="text-[9px] bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald font-bold px-1.5 py-0.2 rounded">
                                You
                              </span>
                            )}
                          </p>
                          <p className="text-[10px] text-slate-500">{u.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-slate-400">
                        {u.phone || "—"}
                      </td>
                      <td className="px-4 py-4 font-bold text-white text-sm">
                        ₦{u.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-bold uppercase ${
                            isAdmin
                              ? "bg-red-500/10 text-red-400 border border-red-500/20"
                              : "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-400 font-medium">
                        {new Date(u.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-bold ${
                            isActive
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        {isAdmin ? (
                          <span className="text-slate-600 font-bold uppercase tracking-wider text-[10px]">Restricted</span>
                        ) : (
                          <button
                            onClick={() => isActive ? handleBlockUser(u.id) : handleUnblockUser(u.id)}
                            disabled={togglePendingId === u.id}
                            className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 font-bold transition-all ${
                              isActive
                                ? "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500 hover:text-white"
                                : "bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20 hover:bg-brand-emerald hover:text-brand-navy-dark"
                            }`}
                          >
                            {isActive ? <UserX size={11} /> : <UserCheck size={11} />}
                            <span>{isActive ? "Suspend Access" : "Activate"}</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
