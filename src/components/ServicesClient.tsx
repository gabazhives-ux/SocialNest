"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, ShoppingCart, Info, ExternalLink } from "lucide-react";

interface Service {
  id: number;
  sizzleServiceId: string;
  name: string;
  category: string;
  sellingPrice: number;
  minQuantity: number;
  maxQuantity: number;
  description: string | null;
}

interface ServicesClientProps {
  initialServices: Service[];
}

export default function ServicesClient({ initialServices }: ServicesClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("all");

  const platforms = [
    { id: "all", name: "All Platforms" },
    { id: "instagram", name: "Instagram" },
    { id: "tiktok", name: "TikTok" },
    { id: "youtube", name: "YouTube" },
    { id: "twitter", name: "Twitter/X" },
  ];

  // Helper to identify platform from category name
  const getPlatformFromCategory = (category: string) => {
    const cat = category.toLowerCase();
    if (cat.includes("instagram") || cat.includes("ig")) return "instagram";
    if (cat.includes("tiktok")) return "tiktok";
    if (cat.includes("youtube") || cat.includes("yt")) return "youtube";
    if (cat.includes("twitter") || cat.includes("twitter/x") || cat.includes("x -") || cat.startsWith("x ")) return "twitter";
    return "other";
  };

  // Filtered services
  const filteredServices = useMemo(() => {
    return initialServices.filter((service) => {
      const matchesSearch =
        service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.sizzleServiceId.includes(searchQuery);

      const servicePlatform = getPlatformFromCategory(service.category);
      const matchesPlatform = selectedPlatform === "all" || servicePlatform === selectedPlatform;

      return matchesSearch && matchesPlatform;
    });
  }, [initialServices, searchQuery, selectedPlatform]);

  // Group services by category for structured layout
  const servicesByCategory = useMemo(() => {
    const groups: Record<string, Service[]> = {};
    filteredServices.forEach((service) => {
      if (!groups[service.category]) {
        groups[service.category] = [];
      }
      groups[service.category].push(service);
    });
    return groups;
  }, [filteredServices]);

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-brand-navy-light border border-white/5 p-6 rounded-2xl">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search service name, ID, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-brand-navy border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
          />
        </div>

        {/* Platform tabs */}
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

      {initialServices.length === 0 ? (
        <div className="text-center py-20 bg-brand-navy-light border border-white/5 rounded-2xl space-y-4">
          <Info className="h-12 w-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Services Available</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            The SMM services catalog is currently empty. If you are an administrator, please log in and sync the services database from the Admin Dashboard.
          </p>
          <div className="pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-emerald px-6 py-2.5 text-sm font-semibold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
            >
              Log in as Admin
            </Link>
          </div>
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="text-center py-20 bg-brand-navy-light border border-white/5 rounded-2xl space-y-2">
          <Info className="h-10 w-10 text-slate-500 mx-auto" />
          <h3 className="text-base font-bold text-white">No matches found</h3>
          <p className="text-slate-400 text-sm">
            Try adjusting your search filters or platform settings.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {Object.entries(servicesByCategory).map(([category, list]) => (
            <div key={category} className="space-y-4">
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-white/5 pb-2">
                <div className="h-2 w-2 rounded-full bg-brand-emerald"></div>
                <h2 className="text-lg font-extrabold text-white tracking-wide uppercase">
                  {category}
                </h2>
                <span className="text-xs text-slate-400 bg-white/5 px-2 py-0.5 rounded-full font-medium">
                  {list.length} {list.length === 1 ? "service" : "services"}
                </span>
              </div>

              {/* Services Table */}
              <div className="overflow-x-auto rounded-xl border border-white/5 bg-brand-navy-light">
                <table className="w-full border-collapse text-left text-sm text-slate-300">
                  <thead className="bg-brand-navy-dark/50 text-slate-400 font-medium border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 text-xs uppercase tracking-wider font-semibold">ID</th>
                      <th className="px-6 py-4 text-xs uppercase tracking-wider font-semibold w-1/2">Service Name</th>
                      <th className="px-6 py-4 text-xs uppercase tracking-wider font-semibold">Rate per 1,000</th>
                      <th className="px-6 py-4 text-xs uppercase tracking-wider font-semibold">Min / Max</th>
                      <th className="px-6 py-4 text-xs uppercase tracking-wider font-semibold text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {list.map((service) => (
                      <tr key={service.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-mono text-xs text-slate-400">
                          {service.sizzleServiceId}
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <p className="font-semibold text-white text-sm">{service.name}</p>
                            {service.description && (
                              <p className="text-xs text-slate-400 max-w-lg leading-relaxed">
                                {service.description}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-brand-emerald whitespace-nowrap">
                          ₦{service.sellingPrice.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-xs text-slate-400 whitespace-nowrap">
                          {service.minQuantity.toLocaleString()} / {service.maxQuantity.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <Link
                            href={`/dashboard/orders?serviceId=${service.sizzleServiceId}`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-emerald/10 border border-brand-emerald/20 px-3.5 py-1.5 text-xs font-semibold text-brand-emerald hover:bg-brand-emerald hover:text-brand-navy-dark transition-colors"
                          >
                            <ShoppingCart size={13} />
                            <span>Order</span>
                            <ExternalLink size={10} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
