"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { 
  Check, 
  X, 
  ExternalLink, 
  FileImage, 
  Search, 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Eye
} from "lucide-react";
import { approveDepositAction, rejectDepositAction } from "@/app/actions/admin";

interface Deposit {
  id: string;
  amount: number;
  transactionId: string;
  receiptImage: string | null;
  status: string;
  createdAt: Date;
  user: {
    name: string;
    email: string;
  };
}

interface AdminDepositsClientProps {
  pending: Deposit[];
  resolved: Deposit[];
}

export default function AdminDepositsClient({ pending, resolved }: AdminDepositsClientProps) {
  const router = useRouter();
  
  const [approvePendingId, setApprovePendingId] = useState<number | null>(null);
  const [rejectPendingId, setRejectPendingId] = useState<number | null>(null);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");
  
  // Lightbox screenshot viewer state
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Feedback states
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleApprove = (id: number) => {
    setError(null);
    setSuccess(null);
    setApprovePendingId(id);

    // Call server action
    startTransition(async () => {
      const res = await approveDepositAction(id);
      setApprovePendingId(null);
      if (res.success) {
        setSuccess("Deposit approved. The user's wallet balance has been credited.");
        router.refresh();
      } else {
        setError(res.error || "Approval transaction failed.");
      }
    });
  };

  const handleReject = (id: number) => {
    setError(null);
    setSuccess(null);
    setRejectPendingId(id);

    // Call server action
    startTransition(async () => {
      const res = await rejectDepositAction(id);
      setRejectPendingId(null);
      if (res.success) {
        setSuccess("Deposit rejected successfully.");
        router.refresh();
      } else {
        setError(res.error || "Rejection action failed.");
      }
    });
  };

  const [_, startTransition] = useTransition();

  // Search filter implementation
  const filteredPending = pending.filter((dep) => {
    const q = searchQuery.toLowerCase();
    return (
      dep.transactionId.toLowerCase().includes(q) ||
      dep.user.name.toLowerCase().includes(q) ||
      dep.user.email.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Feedback alerts */}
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

      {/* Pending deposits table */}
      <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <Clock className="text-amber-400 h-5 w-5" />
            <span>Pending Approvals ({pending.length})</span>
          </h3>

          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search user or reference ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
            />
          </div>
        </div>

        {filteredPending.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            {pending.length === 0 ? "No pending deposit proofs to review." : "No matching deposits found."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-300">
              <thead className="bg-brand-navy-dark/50 text-slate-400 border-b border-white/5">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Amount</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Transaction ID</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Screenshot</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Date Submitted</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredPending.map((dep) => (
                  <tr key={dep.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-4">
                      <p className="font-semibold text-white leading-snug">{dep.user.name}</p>
                      <p className="text-[10px] text-slate-500">{dep.user.email}</p>
                    </td>
                    <td className="px-4 py-4 font-bold text-brand-emerald text-sm">
                      ₦{dep.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-4 font-mono text-slate-400">
                      {dep.transactionId}
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => setLightboxImage(dep.receiptImage || "")}
                        className="inline-flex items-center gap-1.5 rounded bg-brand-emerald/10 border border-brand-emerald/20 px-2.5 py-1 text-[10px] font-bold text-brand-emerald hover:bg-brand-emerald hover:text-brand-navy-dark transition-all"
                      >
                        <Eye size={10} />
                        <span>Inspect Receipt</span>
                      </button>
                    </td>
                    <td className="px-4 py-4 text-slate-400 font-medium">
                      {new Date(dep.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => handleApprove(dep.id)}
                          disabled={approvePendingId !== null || rejectPendingId !== null}
                          className="inline-flex items-center gap-1 rounded bg-emerald-500 text-brand-navy-dark px-3 py-1.5 font-bold hover:bg-emerald-400 transition-colors disabled:opacity-50"
                        >
                          <Check size={12} />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => handleReject(dep.id)}
                          disabled={approvePendingId !== null || rejectPendingId !== null}
                          className="inline-flex items-center gap-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 px-3 py-1.5 font-bold hover:bg-red-500 hover:text-white transition-colors disabled:opacity-50"
                        >
                          <X size={12} />
                          <span>Reject</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Resolved deposits history */}
      <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-4">
        <h3 className="font-bold text-white flex items-center gap-2 border-b border-white/5 pb-4">
          <CheckCircle2 className="text-slate-400 h-5 w-5" />
          <span>Audit History (Resolved Deposits)</span>
        </h3>

        {resolved.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            No deposits have been resolved yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="text-slate-500 border-b border-white/5">
                  <th className="py-2.5 font-semibold">User</th>
                  <th className="py-2.5 font-semibold">Amount</th>
                  <th className="py-2.5 font-semibold">Transaction Reference</th>
                  <th className="py-2.5 font-semibold">Receipt</th>
                  <th className="py-2.5 font-semibold">Resolution</th>
                  <th className="py-2.5 font-semibold text-right">Date Resolved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-300">
                {resolved.map((dep) => (
                  <tr key={dep.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3">
                      <p className="font-medium text-white">{dep.user.name}</p>
                      <p className="text-[10px] text-slate-500">{dep.user.email}</p>
                    </td>
                    <td className="py-3 font-bold text-white">
                      ₦{dep.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </td>
                    <td className="py-3 font-mono text-slate-400">{dep.transactionId}</td>
                    <td className="py-3">
                      <button
                        onClick={() => setLightboxImage(dep.receiptImage || "")}
                        className="text-brand-emerald hover:underline text-[10px] font-bold"
                      >
                        Open Screenshot
                      </button>
                    </td>
                    <td className="py-3">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 font-bold text-[9px] uppercase tracking-wider ${
                          dep.status === "APPROVED"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                            : "bg-red-500/10 text-red-400 border border-red-500/20"
                        }`}
                      >
                        {dep.status === "APPROVED" ? <CheckCircle2 size={10} /> : <XCircle size={10} />}
                        <span>{dep.status}</span>
                      </span>
                    </td>
                    <td className="py-3 text-right text-slate-500 font-medium">
                      {new Date(dep.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Lightbox Modal screenshot viewer */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-dark/90 backdrop-blur-sm">
          <div className="relative max-w-4xl w-full flex flex-col items-center gap-4">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 bg-brand-navy border border-white/10 text-white rounded-full p-2.5 hover:bg-white/10 transition-colors z-10"
              title="Close Viewer"
            >
              <X size={20} />
            </button>
            <div className="relative w-full max-h-[80vh] aspect-[4/3] sm:aspect-video rounded-xl overflow-hidden border border-white/10 bg-brand-navy-dark">
              <img
                src={lightboxImage}
                alt="Payment proof screenshot uploaded by user"
                className="w-full h-full object-contain"
              />
            </div>
            <a
              href={lightboxImage}
              download
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-emerald px-6 py-2.5 text-xs font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
            >
              <ExternalLink size={13} />
              <span>Open in New Tab</span>
            </a>
          </div>
        </div>
      )}

    </div>
  );
}
