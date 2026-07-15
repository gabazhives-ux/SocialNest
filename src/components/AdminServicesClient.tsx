"use client";

import { useState, useTransition, useMemo } from "react";
import { useRouter } from "next/navigation";
import { 
  RefreshCcw, 
  Search, 
  Edit2, 
  Check, 
  X, 
  Info, 
  Power, 
  PowerOff,
  AlertCircle,
  CheckCircle2,
  DollarSign
} from "lucide-react";
import { syncServicesAction, updateServicePriceAction, toggleServiceStatusAction } from "@/app/actions/admin";

interface SmmService {
  id: number;
  sizzleServiceId: string;
  name: string;
  category: string;
  minQuantity: number;
  maxQuantity: number;
  providerPrice: number;
  sellingPrice: number;
  status: string;
}

interface AdminServicesClientProps {
  services: SmmService[];
  sizzleBalance: number;
}

export default function AdminServicesClient({ services, sizzleBalance }: AdminServicesClientProps) {
  const router = useRouter();
  
  const [syncPending, startSyncTransition] = useTransition();
  const [pricePending, startPriceTransition] = useTransition();
  const [statusPendingId, setStatusPendingId] = useState<number | null>(null);

  // Search and Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  // Edit price states
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingPrice, setEditingPrice] = useState("");

  // Feedback
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const platforms = ["all", "instagram", "tiktok", "youtube", "twitter"];

  // Filtered list
  const filteredServices = useMemo(() => {
    return services.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.sizzleServiceId.includes(searchQuery);

      const matchesPlatform =
        selectedPlatform === "all" || s.category.toLowerCase().includes(selectedPlatform);

      return matchesSearch && matchesPlatform;
    });
  }, [services, searchQuery, selectedPlatform]);

  const handleSync = () => {
    setError(null);
    setSuccess(null);
    
    startSyncTransition(async () => {
      const res = await syncServicesAction();
      if (res.success) {
        setSuccess(`Database synchronized! Synced and updated ${res.count} services.`);
        router.refresh();
      } else {
        setError(res.error || "Sync failed.");
      }
    });
  };

  const handlePriceUpdate = (id: number) => {
    const priceNum = parseFloat(editingPrice);
    if (isNaN(priceNum) || priceNum < 0) {
      setError("Please input a valid selling price rate.");
      return;
    }

    setError(null);
    setSuccess(null);

    startPriceTransition(async () => {
      const res = await updateServicePriceAction(id, priceNum);
      if (res.success) {
        setSuccess("Service price rate updated successfully.");
        setEditingId(null);
        setEditingPrice("");
        router.refresh();
      } else {
        setError(res.error || "Failed to update price.");
      }
    });
  };

  const handleToggleStatus = async (id: number, currentStatus: string) => {
    setStatusPendingId(id);
    setError(null);
    setSuccess(null);

    const nextStatus = currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    const res = await toggleServiceStatusAction(id, nextStatus);
    
    setStatusPendingId(null);
    if (res.success) {
      setSuccess(`Service status set to ${nextStatus}.`);
      router.refresh();
    } else {
      setError(res.error || "Status update failed.");
    }
  };

  const startEdit = (id: number, currentPrice: number) => {
    setEditingId(id);
    setEditingPrice(currentPrice.toString());
  };

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Sizzle balance & Sync block */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Sizzle Balance widget */}
        <div className="bg-brand-navy-light border border-white/5 p-6 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Sizzle API Balance</p>
            <p className="text-2xl font-black text-brand-emerald">
              ₦{sizzleBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
            </p>
            <p className="text-[10px] text-slate-400">Used for ordering automated services</p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-brand-emerald/10 border border-brand-emerald/20 flex items-center justify-center text-brand-emerald">
            <DollarSign size={24} />
          </div>
        </div>

        {/* Sync Trigger Card */}
        <div className="md:col-span-2 bg-brand-navy-light border border-white/5 p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">API Sync Administration</h4>
            <p className="text-xs text-slate-400 max-w-md">
              Download latest SMM services from Sizzle API. New services will receive a default 50% profit margin markup. Existing ones will update their metadata.
            </p>
          </div>
          <button
            onClick={handleSync}
            disabled={syncPending}
            className="flex items-center gap-2 rounded-lg bg-brand-emerald px-6 py-3 text-xs font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50 shrink-0 self-start sm:self-auto shadow-md hover:shadow-brand-emerald-glow"
          >
            <RefreshCcw size={14} className={syncPending ? "animate-spin" : ""} />
            <span>{syncPending ? "Syncing..." : "Sync Services Now"}</span>
          </button>
        </div>

      </div>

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

      {/* Filters & Listing */}
      <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-6">
        
        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center border-b border-white/5 pb-4">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 h-4.5 w-4.5" />
            <input
              type="text"
              placeholder="Search service by name or Sizzle ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2 pl-10 pr-4 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-brand-emerald"
            />
          </div>

          <div className="flex gap-2 flex-wrap justify-end">
            {platforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setSelectedPlatform(platform)}
                className={`rounded px-3 py-1 text-xs font-bold uppercase transition-all ${
                  selectedPlatform === platform
                    ? "bg-brand-emerald text-brand-navy-dark"
                    : "bg-brand-navy border border-white/10 text-slate-400 hover:text-white"
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>

        {/* Listing */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-xs">
            No synced services match search parameters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs text-slate-300">
              <thead className="bg-brand-navy-dark/50 text-slate-400 border-b border-white/5">
                <tr>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">ID</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Category</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider w-1/3">Service Details</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Cost Price (Sizzle)</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Selling Rate (SocialNest)</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3 font-semibold uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredServices.map((service) => {
                  const isEditing = editingId === service.id;
                  const isActive = service.status === "ACTIVE";
                  const marginPercent = service.providerPrice > 0 
                    ? Math.round(((service.sellingPrice - service.providerPrice) / service.providerPrice) * 100) 
                    : 0;

                  return (
                    <tr key={service.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4 font-mono text-slate-400">
                        {service.sizzleServiceId}
                      </td>
                      <td className="px-4 py-4 truncate max-w-[120px] font-bold text-white uppercase tracking-wide">
                        {service.category}
                      </td>
                      <td className="px-4 py-4">
                        <div className="space-y-0.5">
                          <p className="font-semibold text-white leading-snug">{service.name}</p>
                          <p className="text-[10px] text-slate-500">
                            Limit: {service.minQuantity.toLocaleString()} - {service.maxQuantity.toLocaleString()}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono">
                        ₦{service.providerPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="px-4 py-4">
                        {isEditing ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              step="0.01"
                              value={editingPrice}
                              onChange={(e) => setEditingPrice(e.target.value)}
                              className="w-20 bg-brand-navy border border-white/20 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-brand-emerald"
                            />
                            <button
                              onClick={() => handlePriceUpdate(service.id)}
                              disabled={pricePending}
                              className="bg-brand-emerald text-brand-navy-dark p-1 rounded"
                            >
                              <Check size={12} />
                            </button>
                            <button
                              onClick={() => setEditingId(null)}
                              className="bg-red-500/10 text-red-400 border border-red-500/20 p-1 rounded"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-brand-emerald text-sm">
                              ₦{service.sellingPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </span>
                            <button
                              onClick={() => startEdit(service.id, service.sellingPrice)}
                              className="text-slate-500 hover:text-white p-0.5"
                            >
                              <Edit2 size={11} />
                            </button>
                            <span className="text-[10px] text-slate-500 bg-white/5 rounded px-1.5 py-0.5 font-bold">
                              {marginPercent}% Margin
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-bold ${
                            isActive
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}
                        >
                          {service.status}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          onClick={() => handleToggleStatus(service.id, service.status)}
                          disabled={statusPendingId === service.id}
                          className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 font-bold transition-all ${
                            isActive
                              ? "bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500 hover:text-white"
                              : "bg-brand-emerald/10 text-brand-emerald border-brand-emerald/20 hover:bg-brand-emerald hover:text-brand-navy-dark"
                          }`}
                        >
                          {isActive ? <PowerOff size={11} /> : <Power size={11} />}
                          <span>{isActive ? "Disable" : "Enable"}</span>
                        </button>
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
