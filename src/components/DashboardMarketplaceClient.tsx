"use client";

import { useState, useEffect, useTransition, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  ShoppingBag, 
  Key, 
  Search, 
  ShoppingCart, 
  AlertCircle, 
  CheckCircle2, 
  Copy, 
  Check, 
  Eye, 
  EyeOff,
  ShieldCheck,
  Tag
} from "lucide-react";
import { purchaseAccountAction } from "@/app/actions/marketplace";

interface DigitalAccount {
  id: number;
  platform: string;
  accountType: string;
  description: string | null;
  price: number;
  status: string;
  credentials?: string | null;
}

interface DashboardMarketplaceClientProps {
  available: DigitalAccount[];
  purchased: DigitalAccount[];
}

export default function DashboardMarketplaceClient({ available, purchased }: DashboardMarketplaceClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefilledPurchaseId = searchParams.get("purchaseId");

  const [activeTab, setActiveTab] = useState<"shop" | "inventory">("shop");
  const [isPending, startTransition] = useTransition();

  // Search query
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  // Selected account for checkout modal
  const [checkoutAccount, setCheckoutAccount] = useState<DigitalAccount | null>(null);
  
  // Feedback
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  // Revealed credentials map
  const [revealedCreds, setRevealedCreds] = useState<Record<number, boolean>>({});
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const platforms = ["all", "instagram", "tiktok", "youtube", "twitter"];

  // Filtered available accounts
  const filteredAvailable = useMemo(() => {
    return available.filter((acc) => {
      const matchesSearch =
        acc.accountType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (acc.description && acc.description.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesPlatform =
        selectedPlatform === "all" || acc.platform.toLowerCase() === selectedPlatform;
      return matchesSearch && matchesPlatform;
    });
  }, [available, searchQuery, selectedPlatform]);

  // Handle prefill parameter
  useEffect(() => {
    if (prefilledPurchaseId && available.length > 0) {
      const match = available.find((acc) => acc.id === parseInt(prefilledPurchaseId));
      if (match) {
        setCheckoutAccount(match);
      }
    }
  }, [prefilledPurchaseId, available]);

  const handlePurchaseConfirm = () => {
    if (!checkoutAccount) return;
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      const res = await purchaseAccountAction(checkoutAccount.id);
      if (res.success) {
        setSuccess(`Purchase completed! Account added to your inventory. Credentials unlocked.`);
        setCheckoutAccount(null);
        setActiveTab("inventory");
        
        // Auto-reveal newly purchased credentials
        setRevealedCreds(prev => ({ ...prev, [checkoutAccount.id]: true }));
        router.refresh();
      } else {
        setError(res.error || "Failed to finalize account purchase.");
        setCheckoutAccount(null);
      }
    });
  };

  const handleCopyCreds = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleRevealCreds = (id: number) => {
    setRevealedCreds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getPlatformStyle = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "instagram": return "bg-pink-500/10 text-pink-400 border-pink-500/20";
      case "tiktok": return "bg-sky-500/10 text-sky-400 border-sky-500/20";
      case "youtube": return "bg-red-500/10 text-red-400 border-red-500/20";
      case "twitter": return "bg-slate-500/10 text-slate-300 border-slate-500/20";
      default: return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header and Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Accounts Store</h1>
          <p className="text-slate-400 text-sm">
            Browse established stock inventory or manage purchased login credentials.
          </p>
        </div>

        <div className="flex rounded-lg border border-white/5 bg-brand-navy-dark p-1 self-start">
          <button
            onClick={() => {
              setActiveTab("shop");
              setError(null);
              setSuccess(null);
            }}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === "shop"
                ? "bg-brand-emerald text-brand-navy-dark"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <ShoppingBag size={14} />
            <span>Store Catalog</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("inventory");
              setError(null);
              setSuccess(null);
            }}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === "inventory"
                ? "bg-brand-emerald text-brand-navy-dark"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <Key size={14} />
            <span>My Inventory ({purchased.length})</span>
          </button>
        </div>
      </div>

      {/* Messages */}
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

      {/* Tabs panels */}
      {activeTab === "shop" ? (
        <div className="space-y-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-brand-navy-light border border-white/5 p-6 rounded-2xl">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search stock type, niche..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-brand-emerald"
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              {platforms.map((platform) => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold uppercase transition-all ${
                    selectedPlatform === platform
                      ? "bg-brand-emerald text-brand-navy-dark"
                      : "bg-brand-navy border border-white/10 text-slate-300 hover:text-white"
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>

          {/* Cards catalog */}
          {filteredAvailable.length === 0 ? (
            <div className="text-center py-20 bg-brand-navy-light border border-white/5 rounded-2xl text-slate-500">
              No matching accounts available. Check back soon!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAvailable.map((acc) => (
                <div
                  key={acc.id}
                  className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 flex flex-col justify-between hover:border-brand-emerald/20 transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className={`rounded border px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${getPlatformStyle(acc.platform)}`}>
                        {acc.platform}
                      </span>
                      <span className="text-lg font-extrabold text-white">₦{acc.price.toLocaleString()}</span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-tight">{acc.accountType}</h3>

                    {acc.description && (
                      <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line bg-brand-navy/30 border border-white/5 rounded-lg p-3">
                        {acc.description}
                      </p>
                    )}

                    <div className="space-y-2 border-t border-white/5 pt-4">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 size={13} className="text-brand-emerald" />
                        <span>Instant Delivery</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <ShieldCheck size={13} className="text-brand-emerald" />
                        <span>Anti-Reclaim Guarantee</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => setCheckoutAccount(acc)}
                      className="w-full flex items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
                    >
                      <ShoppingCart size={15} />
                      <span>Purchase Account</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Inventory Panel (My Purchased accounts) */
        <div className="space-y-6">
          {purchased.length === 0 ? (
            <div className="text-center py-20 bg-brand-navy-light border border-white/5 rounded-2xl text-slate-500 text-sm">
              <Key className="h-8 w-8 text-slate-600 mx-auto mb-2" />
              <p>You haven't purchased any digital accounts yet. Go to the Catalog to buy one!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {purchased.map((acc) => {
                const showCreds = revealedCreds[acc.id] || false;
                return (
                  <div
                    key={acc.id}
                    className="bg-brand-navy-light border border-white/5 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                  >
                    {/* Meta description */}
                    <div className="space-y-3 lg:max-w-md">
                      <div className="flex items-center gap-3">
                        <span className={`rounded border px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${getPlatformStyle(acc.platform)}`}>
                          {acc.platform}
                        </span>
                        <span className="text-sm font-extrabold text-white">₦{acc.price.toLocaleString()}</span>
                      </div>
                      <h3 className="text-base font-bold text-white">{acc.accountType}</h3>
                      {acc.description && (
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{acc.description}</p>
                      )}
                    </div>

                    {/* Credentials container */}
                    <div className="flex-1 bg-brand-navy border border-white/5 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1.5 w-full">
                        <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider flex items-center gap-1.5">
                          <Key size={10} className="text-brand-emerald" />
                          <span>Login Credentials</span>
                        </p>
                        
                        <div className="font-mono text-xs text-slate-200 bg-brand-navy-dark p-2.5 rounded border border-white/5 whitespace-pre-wrap break-all select-all select-none">
                          {showCreds ? (
                            acc.credentials || "Credentials missing. Contact support."
                          ) : (
                            <span className="text-slate-600 select-none">••••••••••••••••••••••••••••••••••••</span>
                          )}
                        </div>
                      </div>

                      <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0">
                        {/* Toggle reveal */}
                        <button
                          onClick={() => toggleRevealCreds(acc.id)}
                          className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded bg-white/5 border border-white/10 hover:bg-white/10 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors"
                        >
                          {showCreds ? (
                            <>
                              <EyeOff size={13} />
                              <span>Hide</span>
                            </>
                          ) : (
                            <>
                              <Eye size={13} />
                              <span>Reveal</span>
                            </>
                          )}
                        </button>

                        {/* Copy details */}
                        <button
                          disabled={!showCreds || !acc.credentials}
                          onClick={() => handleCopyCreds(acc.id, acc.credentials || "")}
                          className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald hover:bg-brand-emerald hover:text-brand-navy-dark px-3 py-2 text-xs font-bold transition-all disabled:opacity-30 disabled:pointer-events-none"
                        >
                          {copiedId === acc.id ? (
                            <>
                              <Check size={13} />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Checkout Modal Confirmation */}
      {checkoutAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy-dark/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-brand-navy border border-white/5 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl relative">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShoppingCart size={18} className="text-brand-emerald" />
              <span>Confirm Purchase</span>
            </h3>
            
            <p className="text-xs text-slate-300 leading-relaxed">
              Are you sure you want to purchase this digital account? The amount will be deducted directly from your wallet balance, and login details will be instantly revealed.
            </p>

            <div className="bg-brand-navy-light border border-white/5 rounded-xl p-4 space-y-3 text-xs">
              <div className="flex justify-between font-bold">
                <span className="text-slate-400">Account Type</span>
                <span className="text-white">{checkoutAccount.accountType}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-white/5 pt-3">
                <span className="text-slate-400">Platform</span>
                <span className="text-white uppercase">{checkoutAccount.platform}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-white/5 pt-3 text-sm text-brand-emerald">
                <span>Total Cost</span>
                <span>₦{checkoutAccount.price.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setCheckoutAccount(null)}
                className="flex-1 rounded-lg border border-white/10 hover:bg-white/5 py-3 text-xs font-semibold text-slate-400 transition-colors"
              >
                Cancel
              </button>
              
              <button
                onClick={handlePurchaseConfirm}
                disabled={isPending}
                className="flex-1 rounded-lg bg-brand-emerald hover:bg-brand-emerald-hover py-3 text-xs font-bold text-brand-navy-dark transition-colors shadow-md hover:shadow-brand-emerald-glow"
              >
                {isPending ? "Deducting..." : "Confirm & Unlock"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
