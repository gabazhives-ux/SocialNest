"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ShoppingCart, ShoppingBag, ShieldCheck, Check } from "lucide-react";

interface DigitalAccount {
  id: number;
  platform: string;
  accountType: string;
  description: string | null;
  price: number;
  status: string;
}

interface MarketplaceClientProps {
  initialAccounts: DigitalAccount[];
}

export default function MarketplaceClient({ initialAccounts }: MarketplaceClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  const platforms = [
    { id: "all", name: "All Stocks" },
    { id: "instagram", name: "Instagram" },
    { id: "tiktok", name: "TikTok" },
    { id: "youtube", name: "YouTube" },
    { id: "twitter", name: "Twitter/X" },
  ];

  // Filters
  const filteredAccounts = useMemo(() => {
    return initialAccounts.filter((account) => {
      const matchesSearch =
        account.accountType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (account.description && account.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        account.platform.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPlatform =
        selectedPlatform === "all" || account.platform.toLowerCase() === selectedPlatform;

      return matchesSearch && matchesPlatform;
    });
  }, [initialAccounts, searchQuery, selectedPlatform]);

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "instagram":
        return "bg-pink-500/10 text-pink-400 border-pink-500/20";
      case "tiktok":
        return "bg-sky-500/10 text-sky-400 border-sky-500/20";
      case "youtube":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      case "twitter":
      case "twitter/x":
        return "bg-slate-500/10 text-slate-300 border-slate-500/20";
      default:
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
  };

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Filters Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-brand-navy-light border border-white/5 p-6 rounded-2xl">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search account type, keywords, niche..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              className={`rounded-lg px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                selectedPlatform === platform.id
                  ? "bg-brand-emerald text-brand-navy-dark shadow-md shadow-brand-emerald-glow"
                  : "bg-brand-navy border border-white/10 text-slate-300 hover:text-white hover:border-white/20"
              }`}
            >
              {platform.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Accounts */}
      {filteredAccounts.length === 0 ? (
        <div className="text-center py-20 bg-brand-navy-light border border-white/5 rounded-2xl space-y-4">
          <ShoppingBag className="h-12 w-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Accounts Currently in Stock</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            Check back later! We regularly update our marketplace with fresh, organic accounts across multiple platforms.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAccounts.map((account) => (
            <div
              key={account.id}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-brand-emerald/30 hover:shadow-lg hover:shadow-brand-emerald-glow/5 transition-all group"
            >
              <div className="space-y-4">
                {/* Platform Badge and Price */}
                <div className="flex justify-between items-center">
                  <span
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${getPlatformColor(
                      account.platform
                    )}`}
                  >
                    {account.platform}
                  </span>
                  <span className="text-lg font-extrabold text-white">
                    ₦{account.price.toLocaleString()}
                  </span>
                </div>

                {/* Account Type and Niche */}
                <h3 className="text-lg font-bold text-white group-hover:text-brand-emerald transition-colors leading-tight">
                  {account.accountType}
                </h3>

                {/* Description */}
                {account.description && (
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                    {account.description}
                  </p>
                )}

                {/* Secure Badge list */}
                <div className="border-t border-white/5 pt-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Check size={14} className="text-brand-emerald" />
                    <span>Instant Automated Delivery</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Check size={14} className="text-brand-emerald" />
                    <span>Includes Original Linked Email</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <ShieldCheck size={14} className="text-brand-emerald" />
                    <span>100% Anti-Reclaim Guarantee</span>
                  </div>
                </div>
              </div>

              {/* Checkout link */}
              <div className="pt-6">
                <Link
                  href={`/dashboard/marketplace?purchaseId=${account.id}`}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover shadow-md hover:shadow-brand-emerald-glow transition-all"
                >
                  <ShoppingCart size={15} />
                  <span>Buy Account</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
