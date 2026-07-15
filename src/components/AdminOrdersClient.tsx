"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { 
  Search, 
  RefreshCcw, 
  ExternalLink, 
  AlertCircle, 
  CheckCircle2, 
  ShoppingCart,
  User,
  Link2
} from "lucide-react";
import { syncOrderStatusAction } from "@/app/actions/admin";

interface SmmOrder {
  id: number;
  providerOrderId: string | null;
  link: string;
  quantity: number;
  amount: number;
  status: string;
  createdAt: Date;
  service: {
    name: string;
    sizzleServiceId: string;
  };
  user: {
    name: string;
    email: string;
  };
}

interface AdminOrdersClientProps {
  orders: SmmOrder[];
}

export default function AdminOrdersClient({ orders }: AdminOrdersClientProps) {
  const router = useRouter();
  
  const [syncPendingId, setSyncPendingId] = useState<number | null>(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Feedback states
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [_, startTransition] = useTransition();

  const handleSyncStatus = (id: number) => {
    setError(null);
    setSuccess(null);
    setSyncPendingId(id);

    startTransition(async () => {
      const res = await syncOrderStatusAction(id);
      setSyncPendingId(null);
      if (res.success) {
        setSuccess("Order status checked and synchronized successfully with Sizzle API.");
        router.refresh();
      } else {
        setError(res.error || "Failed to sync order status.");
      }
    });
  };

  // Filter implementation
  const filteredOrders = orders.filter((order) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      order.id.toString().includes(q) ||
      (order.providerOrderId && order.providerOrderId.includes(q)) ||
      order.link.toLowerCase().includes(q) ||
      order.user.name.toLowerCase().includes(q) ||
      order.user.email.toLowerCase().includes(q) ||
      order.service.name.toLowerCase().includes(q);

    const matchesStatus = statusFilter === "ALL" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statuses = ["ALL", "PENDING", "PROCESSING", "COMPLETED", "CANCELLED"];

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

      {/* Orders Table Container */}
      <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
          <h3 className="font-bold text-white flex items-center gap-2">
            <ShoppingCart className="text-brand-emerald h-5 w-5" />
            <span>Master SMM Orders Tracker</span>
          </h3>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
            {/* Search box */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search user, link, Sizzle ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-56 bg-brand-navy border border-white/10 rounded-lg py-2 pl-9 pr-4 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
              />
            </div>

            {/* Status filters */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-brand-navy border border-white/10 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-brand-emerald"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  Status: {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-xs">
            {orders.length === 0 ? "No SMM orders have been placed on the system." : "No matching orders found."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-300">
              <thead className="bg-brand-navy-dark/50 text-slate-400 border-b border-white/5">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Order ID</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Client</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider w-1/4">Service Detail</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Link</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Quantity</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Cost</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider text-right">Provider Sync</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredOrders.map((order) => {
                  const isPendingOrProcessing = order.status === "PENDING" || order.status === "PROCESSING";

                  return (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4 font-mono text-slate-500">
                        <div className="space-y-0.5">
                          <p className="text-slate-300">Loc #{order.id}</p>
                          <p className="text-[10px]">Sizzle: {order.providerOrderId || "N/A"}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="space-y-0.5">
                          <p className="font-semibold text-white flex items-center gap-1">
                            <User size={10} className="text-slate-400" />
                            <span>{order.user.name}</span>
                          </p>
                          <p className="text-[10px] text-slate-500 font-medium">{order.user.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <div className="space-y-0.5">
                          <p className="font-semibold text-white leading-snug">{order.service.name}</p>
                          <p className="text-[10px] text-slate-500">ID: {order.service.sizzleServiceId}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono">
                        <a
                          href={order.link}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:text-brand-emerald inline-flex items-center gap-1 text-slate-400 underline"
                        >
                          <span>Open link</span>
                          <Link2 size={10} />
                        </a>
                      </td>
                      <td className="px-4 py-4 font-mono">
                        {order.quantity.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 font-bold text-white">
                        ₦{order.amount.toLocaleString()}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-block rounded px-2.5 py-0.5 font-bold uppercase tracking-wider text-[10px] ${
                            order.status === "COMPLETED"
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : order.status === "PROCESSING"
                              ? "bg-sky-500/10 text-sky-400 border border-sky-500/20"
                              : order.status === "PENDING"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        {isPendingOrProcessing ? (
                          <button
                            onClick={() => handleSyncStatus(order.id)}
                            disabled={syncPendingId === order.id}
                            className="inline-flex items-center gap-1 rounded bg-brand-emerald/10 border border-brand-emerald/20 px-2.5 py-1 font-bold text-brand-emerald hover:bg-brand-emerald hover:text-brand-navy-dark transition-all disabled:opacity-50"
                          >
                            <RefreshCcw size={10} className={syncPendingId === order.id ? "animate-spin" : ""} />
                            <span>Refresh</span>
                          </button>
                        ) : (
                          <span className="text-slate-600 font-bold uppercase tracking-wider text-[10px]">Synced</span>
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
