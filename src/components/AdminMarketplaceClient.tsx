"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { 
  Plus, 
  Trash2, 
  Search, 
  Layers, 
  ShoppingCart, 
  CheckCircle2, 
  AlertCircle, 
  User, 
  Calendar,
  Key
} from "lucide-react";
import { createDigitalAccountAction, deleteDigitalAccountAction } from "@/app/actions/admin";

interface DigitalAccount {
  id: number;
  platform: string;
  accountType: string;
  description: string | null;
  price: number;
  credentials?: string | null;
  status: string;
  createdAt: Date;
  buyer?: {
    name: string;
    email: string;
  } | null;
}

interface AdminMarketplaceClientProps {
  accounts: DigitalAccount[];
}

export default function AdminMarketplaceClient({ accounts }: AdminMarketplaceClientProps) {
  const router = useRouter();
  
  const [createPending, startCreateTransition] = useTransition();
  const [deletePendingId, setDeletePendingId] = useState<number | null>(null);

  // Form State
  const [platform, setPlatform] = useState("instagram");
  const [accountType, setAccountType] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [credentials, setCredentials] = useState("");

  // Tabs and search filters
  const [activeTab, setActiveTab] = useState<"available" | "sold">("available");
  const [searchQuery, setSearchQuery] = useState("");

  // Feedback states
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!platform || !accountType || !price || !credentials) {
      setError("Please fill in all required fields (Platform, Type, Price, and Credentials).");
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum < 0) {
      setError("Please enter a valid price.");
      return;
    }

    const formData = new FormData();
    formData.append("platform", platform);
    formData.append("accountType", accountType);
    formData.append("price", price);
    formData.append("description", description);
    formData.append("credentials", credentials);

    startCreateTransition(async () => {
      const res = await createDigitalAccountAction(null, formData);
      if (res.success) {
        setSuccess("New digital account successfully loaded into the store catalog!");
        setAccountType("");
        setPrice("");
        setDescription("");
        setCredentials("");
        router.refresh();
      } else {
        setError(res.error || "Failed to create account stock.");
      }
    });
  };

  const handleDelete = (id: number) => {
    if (!confirm("Are you absolutely sure you want to delete this stock item from the database? This cannot be undone.")) {
      return;
    }

    setError(null);
    setSuccess(null);
    setDeletePendingId(id);

    startCreateTransition(async () => {
      const res = await deleteDigitalAccountAction(id);
      setDeletePendingId(null);
      if (res.success) {
        setSuccess("Stock item deleted successfully from the inventory.");
        router.refresh();
      } else {
        setError(res.error || "Failed to delete account stock.");
      }
    });
  };

  // Filter listings
  const filteredAccounts = accounts.filter((acc) => {
    const isTabMatch = activeTab === "available" ? acc.status === "AVAILABLE" : acc.status === "SOLD";
    const q = searchQuery.toLowerCase();
    const isSearchMatch =
      acc.accountType.toLowerCase().includes(q) ||
      acc.platform.toLowerCase().includes(q) ||
      (acc.description && acc.description.toLowerCase().includes(q)) ||
      (acc.buyer && (acc.buyer.name.toLowerCase().includes(q) || acc.buyer.email.toLowerCase().includes(q)));

    return isTabMatch && isSearchMatch;
  });

  const getPlatformStyle = (plat: string) => {
    switch (plat.toLowerCase()) {
      case "instagram": return "bg-pink-500/10 text-pink-400 border-pink-500/20";
      case "tiktok": return "bg-sky-500/10 text-sky-400 border-sky-500/20";
      case "youtube": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "twitter": return "bg-slate-500/10 text-slate-300 border-slate-500/20";
      default: return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Column: Create Form */}
      <div className="lg:col-span-5 bg-brand-navy-light border border-white/5 p-6 rounded-2xl space-y-6">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Plus size={18} className="text-brand-emerald" />
          <span>Upload Digital Stock</span>
        </h3>

        {error && (
          <div className="flex items-start gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{error}</p>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-3 rounded-lg border border-brand-emerald/20 bg-brand-emerald/10 p-3.5 text-xs text-brand-emerald">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{success}</p>
          </div>
        )}

        <form onSubmit={handleCreateAccount} className="space-y-4">
          {/* Platform */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Social Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white focus:outline-none focus:border-brand-emerald"
            >
              <option value="instagram">Instagram</option>
              <option value="tiktok">TikTok</option>
              <option value="youtube">YouTube</option>
              <option value="twitter">Twitter</option>
            </select>
          </div>

          {/* Account Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Account Type / Headline
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 5k Followers - Organic Gaming Niche"
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
            />
          </div>

          {/* Price */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Price (₦)
            </label>
            <input
              type="number"
              required
              placeholder="e.g. 15000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
            />
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Description / Metadata Details (Optional)
            </label>
            <textarea
              rows={3}
              placeholder="Organic engagement stats, creation date, recovery email details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
            />
          </div>

          {/* Credentials */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Key size={12} className="text-brand-emerald" />
              <span>Login Credentials (Secret Delivery)</span>
            </label>
            <textarea
              rows={3}
              required
              placeholder="Username: instagame_5k&#10;Password: pass1234&#10;Original Email: recovery@gmail.com&#10;Email Password: mailpass1234"
              value={credentials}
              onChange={(e) => setCredentials(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-2.5 px-4 text-xs font-mono text-white placeholder-slate-600 focus:outline-none focus:border-brand-emerald"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={createPending}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50"
          >
            <span>{createPending ? "Loading Stock..." : "Publish Stock Item"}</span>
          </button>
        </form>
      </div>

      {/* Right Column: Inventory Lists */}
      <div className="lg:col-span-7 bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-6">
        
        {/* Filter header */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-white/5 pb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("available")}
              className={`rounded px-3 py-1.5 text-xs font-bold uppercase transition-all ${
                activeTab === "available"
                  ? "bg-brand-emerald text-brand-navy-dark"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Available Stock
            </button>
            <button
              onClick={() => setActiveTab("sold")}
              className={`rounded px-3 py-1.5 text-xs font-bold uppercase transition-all ${
                activeTab === "sold"
                  ? "bg-brand-emerald text-brand-navy-dark"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Sold Archive
            </button>
          </div>

          <div className="relative w-full sm:w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 h-3.5 w-3.5" />
            <input
              type="text"
              placeholder="Filter stock..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-brand-navy border border-white/10 rounded-lg py-1.5 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald"
            />
          </div>
        </div>

        {/* Listing cards */}
        {filteredAccounts.length === 0 ? (
          <div className="text-center py-16 text-slate-500 text-xs">
            No stock records match filters.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredAccounts.map((acc) => (
              <div
                key={acc.id}
                className="bg-brand-navy border border-white/5 rounded-xl p-5 space-y-4 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getPlatformStyle(acc.platform)}`}>
                      {acc.platform}
                    </span>
                    <span className="text-sm font-bold text-white">₦{acc.price.toLocaleString()}</span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-200">{acc.accountType}</h4>
                  {acc.description && (
                    <p className="text-xs text-slate-400 max-w-md truncate" title={acc.description}>
                      {acc.description}
                    </p>
                  )}
                  {/* Secret Delivered credentials info (displayed for admin review) */}
                  <div className="space-y-1 bg-brand-navy-dark border border-white/5 rounded p-2.5">
                    <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider flex items-center gap-1">
                      <Key size={9} />
                      <span>Loaded credentials</span>
                    </span>
                    <p className="font-mono text-[10px] text-slate-300 break-all select-all leading-normal whitespace-pre-wrap">
                      {acc.credentials}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex flex-col items-end gap-3 justify-center md:border-l md:border-white/5 md:pl-5">
                  {acc.status === "AVAILABLE" ? (
                    <button
                      onClick={() => handleDelete(acc.id)}
                      disabled={deletePendingId === acc.id}
                      className="inline-flex items-center gap-1 rounded bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white px-3 py-1.5 text-xs font-bold transition-all disabled:opacity-50"
                    >
                      <Trash2 size={12} />
                      <span>Delete</span>
                    </button>
                  ) : (
                    <div className="text-right space-y-1">
                      <div className="inline-flex items-center gap-1 text-[10px] bg-slate-500/10 border border-slate-500/20 text-slate-400 px-2 py-0.5 rounded font-bold uppercase">
                        Sold out
                      </div>
                      {acc.buyer && (
                        <div className="space-y-0.5">
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                            <User size={10} />
                            <span>{acc.buyer.name}</span>
                          </p>
                          <p className="text-[9px] text-slate-500 max-w-[120px] truncate">{acc.buyer.email}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
