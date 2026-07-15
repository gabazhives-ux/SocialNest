"use client";

import { useState, useEffect, useMemo, useTransition } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { 
  ShoppingCart, 
  History, 
  Link2, 
  Hash, 
  Info, 
  AlertCircle, 
  CheckCircle2, 
  RefreshCcw,
  Zap
} from "lucide-react";
import { placeSmmOrderAction, requestRefillAction } from "@/app/actions/orders";

interface SmmService {
  id: number;
  sizzleServiceId: string;
  name: string;
  category: string;
  description: string | null;
  sellingPrice: number;
  minQuantity: number;
  maxQuantity: number;
}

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
}

interface SmmOrdersClientProps {
  services: SmmService[];
  orders: SmmOrder[];
}

export default function SmmOrdersClient({ services, orders }: SmmOrdersClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prefilledServiceId = searchParams.get("serviceId");

  const [activeTab, setActiveTab] = useState<"order" | "history">("order");
  const [isPending, startTransition] = useTransition();
  const [refillPendingId, setRefillPendingId] = useState<number | null>(null);

  // Form State
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [link, setLink] = useState("");
  const [quantity, setQuantity] = useState("");
  
  // Feedback States
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Extract Categories
  const categories = useMemo(() => {
    const cats = new Set(services.map((s) => s.category));
    return Array.from(cats);
  }, [services]);

  // Filtered Services for Selected Category
  const filteredServices = useMemo(() => {
    if (!selectedCategory) return [];
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  // Selected Service Details
  const selectedService = useMemo(() => {
    if (!selectedServiceId) return null;
    return services.find((s) => s.sizzleServiceId === selectedServiceId) || null;
  }, [services, selectedServiceId]);

  // Live Price Calculation
  const calculatedCost = useMemo(() => {
    if (!selectedService || !quantity) return 0;
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) return 0;
    return parseFloat(((selectedService.sellingPrice * qty) / 1000).toFixed(2));
  }, [selectedService, quantity]);

  // Handle Prefill from Search Parameters
  useEffect(() => {
    if (prefilledServiceId && services.length > 0) {
      const match = services.find((s) => s.sizzleServiceId === prefilledServiceId);
      if (match) {
        setSelectedCategory(match.category);
        setSelectedServiceId(match.sizzleServiceId);
        setActiveTab("order");
      }
    }
  }, [prefilledServiceId, services]);

  // Reset selected service when category changes (unless prefilling)
  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setSelectedServiceId("");
    setError(null);
    setSuccess(null);
  };

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!selectedServiceId || !link || !quantity) {
      setError("Please fill out all order parameters.");
      return;
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      setError("Please specify a valid quantity.");
      return;
    }

    if (selectedService) {
      if (qty < selectedService.minQuantity || qty > selectedService.maxQuantity) {
        setError(`Quantity must be between ${selectedService.minQuantity.toLocaleString()} and ${selectedService.maxQuantity.toLocaleString()} for this service.`);
        return;
      }
    }

    const formData = new FormData();
    formData.append("sizzleServiceId", selectedServiceId);
    formData.append("link", link);
    formData.append("quantity", quantity);

    startTransition(async () => {
      const res = await placeSmmOrderAction(null, formData);
      if (res.success) {
        setSuccess(`Order placed successfully! Sizzle ID: ${res.orderId}. Funds have been deducted.`);
        setLink("");
        setQuantity("");
        router.refresh();
      } else {
        setError(res.error || "Failed to place SMM order.");
      }
    });
  };

  const handleRequestRefill = async (orderId: number) => {
    setRefillPendingId(orderId);
    setError(null);
    setSuccess(null);

    const res = await requestRefillAction(orderId);
    setRefillPendingId(null);
    
    if (res.success) {
      setSuccess("Refill request submitted successfully to Sizzle API.");
      router.refresh();
    } else {
      setError(res.error || "Refill request failed.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Title & Navigation Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">SMM Services Panel</h1>
          <p className="text-slate-400 text-sm">
            Place automated requests for Instagram, TikTok, YouTube, and Twitter.
          </p>
        </div>

        {/* Tab triggers */}
        <div className="flex rounded-lg border border-white/5 bg-brand-navy-dark p-1">
          <button
            onClick={() => {
              setActiveTab("order");
              setError(null);
              setSuccess(null);
            }}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === "order"
                ? "bg-brand-emerald text-brand-navy-dark"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <ShoppingCart size={14} />
            <span>Place Order</span>
          </button>
          <button
            onClick={() => {
              setActiveTab("history");
              setError(null);
              setSuccess(null);
            }}
            className={`flex items-center gap-2 rounded-md px-4 py-2 text-xs font-bold uppercase transition-all ${
              activeTab === "history"
                ? "bg-brand-emerald text-brand-navy-dark"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <History size={14} />
            <span>Order Logs</span>
          </button>
        </div>
      </div>

      {/* Main feedback banners */}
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

      {/* Tabs Layout */}
      {activeTab === "order" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Order Placement Form */}
          <div className="lg:col-span-7 bg-brand-navy-light border border-white/5 p-6 sm:p-8 rounded-2xl">
            {services.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <Info className="h-10 w-10 text-slate-500 mx-auto" />
                <h4 className="text-white font-bold">No Active Services Available</h4>
                <p className="text-slate-400 text-xs max-w-sm mx-auto">
                  Reseller service catalogs are empty. The administrator must trigger a sync from their dashboard first.
                </p>
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="space-y-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Zap size={18} className="text-brand-emerald" />
                  <span>Configure SMM Order</span>
                </h3>

                {/* Category Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Service Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => handleCategoryChange(e.target.value)}
                    className="w-full bg-brand-navy border border-white/10 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
                  >
                    <option value="">-- Choose Category --</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Service Selector */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    SMM Service Package
                  </label>
                  <select
                    disabled={!selectedCategory}
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full bg-brand-navy border border-white/10 rounded-lg py-3 px-4 text-sm text-white focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all disabled:opacity-50"
                  >
                    <option value="">-- Choose Package --</option>
                    {filteredServices.map((s) => (
                      <option key={s.sizzleServiceId} value={s.sizzleServiceId}>
                        [{s.sizzleServiceId}] {s.name} - ₦{s.sellingPrice}/1K
                      </option>
                    ))}
                  </select>
                </div>

                {/* Target Link */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Link2 size={12} />
                    <span>Target URL / Profile Link</span>
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://instagram.com/p/..."
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    className="w-full bg-brand-navy border border-white/10 rounded-lg py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
                  />
                </div>

                {/* Quantity */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                    <Hash size={12} />
                    <span>Order Quantity</span>
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 1000"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full bg-brand-navy border border-white/10 rounded-lg py-3 px-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-brand-emerald focus:ring-1 focus:ring-brand-emerald transition-all"
                  />
                </div>

                {/* Cost Calculation Banner */}
                {selectedService && (
                  <div className="border border-brand-emerald/20 bg-brand-emerald/5 rounded-xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-400">Total Purchase Cost</p>
                      <p className="text-lg font-black text-brand-emerald">
                        ₦{calculatedCost.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right text-xs text-slate-400">
                      <p>Rate: ₦{selectedService.sellingPrice}/1K</p>
                      <p>Limit: {selectedService.minQuantity.toLocaleString()} - {selectedService.maxQuantity.toLocaleString()}</p>
                    </div>
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isPending || !selectedServiceId}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors disabled:opacity-50"
                >
                  {isPending ? (
                    <span>Placing Order...</span>
                  ) : (
                    <>
                      <ShoppingCart size={15} />
                      <span>Place Order</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Helper panel */}
          <div className="lg:col-span-5 space-y-6">
            {/* Service details sidebar */}
            {selectedService ? (
              <div className="bg-brand-navy-light border border-white/5 p-6 rounded-2xl space-y-4 animate-slide-up">
                <h4 className="text-sm font-bold uppercase tracking-wider text-brand-emerald">
                  Service Information
                </h4>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-semibold">Service Name</p>
                  <p className="text-sm font-bold text-white leading-snug">{selectedService.name}</p>
                </div>
                {selectedService.description && (
                  <div>
                    <p className="text-xs text-slate-400 uppercase font-semibold">Description / Instruction</p>
                    <p className="text-xs text-slate-300 leading-relaxed bg-brand-navy border border-white/5 rounded-lg p-3 mt-1 whitespace-pre-line">
                      {selectedService.description}
                    </p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500">Min Quantity</p>
                    <p className="text-sm font-bold text-white">{selectedService.minQuantity.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Max Quantity</p>
                    <p className="text-sm font-bold text-white">{selectedService.maxQuantity.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-brand-navy-light border border-white/5 p-6 rounded-2xl text-center py-12 text-slate-500 text-xs">
                Select a service package to view description details and specifications.
              </div>
            )}

            {/* Quick SMM Guidelines */}
            <div className="border border-white/5 p-6 rounded-2xl bg-brand-navy-dark space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Before Placing SMM Orders</h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-brand-emerald mt-0.5">•</span>
                  <span>Ensure the profile is set to <strong>Public</strong>. Private profile links will error and cannot be refunded.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-emerald mt-0.5">•</span>
                  <span>Do not change usernames/links while the order is processing.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-emerald mt-0.5">•</span>
                  <span>Do not place multiple orders for the same link until the first is completed.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      ) : (
        /* Order History Logs */
        <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <History size={18} className="text-brand-emerald" />
            <span>SMM Order Logs</span>
          </h3>

          {orders.length === 0 ? (
            <div className="text-center py-16 text-slate-500 text-sm space-y-2">
              <ShoppingCart className="h-8 w-8 text-slate-600 mx-auto" />
              <p>No SMM orders placed yet. Fund your wallet and place your first order!</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm text-slate-300">
                <thead className="bg-brand-navy-dark/50 text-slate-400 font-medium border-b border-white/5">
                  <tr>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold">ID</th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold w-1/3">Service</th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold">Target Link</th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold">Quantity</th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold">Cost</th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold">Status</th>
                    <th className="px-4 py-3 text-xs uppercase tracking-wider font-semibold text-right font-semibold">Refill</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                      <td className="px-4 py-4 font-mono text-xs text-slate-500">
                        {order.providerOrderId || `Loc #${order.id}`}
                      </td>
                      <td className="px-4 py-4">
                        <div className="space-y-0.5">
                          <p className="font-semibold text-white leading-snug">{order.service.name}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                            Sizzle ID: {order.service.sizzleServiceId}
                          </p>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-slate-400 truncate max-w-[150px]">
                        <a href={order.link} target="_blank" rel="noreferrer" className="hover:text-brand-emerald flex items-center gap-1 underline">
                          <span>Link</span>
                          <Link2 size={10} />
                        </a>
                      </td>
                      <td className="px-4 py-4 font-mono">{order.quantity.toLocaleString()}</td>
                      <td className="px-4 py-4 font-bold text-white">₦{order.amount.toLocaleString()}</td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-block rounded px-2.5 py-1 text-xs font-semibold uppercase tracking-wider ${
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
                        {order.status === "COMPLETED" ? (
                          <button
                            onClick={() => handleRequestRefill(order.id)}
                            disabled={refillPendingId === order.id}
                            className="inline-flex items-center gap-1 rounded bg-brand-emerald/10 border border-brand-emerald/20 hover:bg-brand-emerald hover:text-brand-navy-dark px-2.5 py-1 text-xs font-bold text-brand-emerald transition-all disabled:opacity-50"
                          >
                            <RefreshCcw size={11} className={refillPendingId === order.id ? "animate-spin" : ""} />
                            <span>Refill</span>
                          </button>
                        ) : (
                          <span className="text-xs text-slate-600 font-bold uppercase tracking-wider">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
