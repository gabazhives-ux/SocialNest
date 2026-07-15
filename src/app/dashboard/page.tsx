import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { 
  Wallet, 
  ShoppingCart, 
  CheckCircle, 
  Clock, 
  ShoppingBag, 
  ArrowRight,
  TrendingUp,
  History,
  Tag
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  const userId = user.id;

  // Run statistics queries in parallel
  const [
    totalOrders,
    completedOrders,
    pendingOrders,
    accountPurchases,
    recentOrders,
    recentTransactions
  ] = await Promise.all([
    prisma.smmOrder.count({ where: { userId } }),
    prisma.smmOrder.count({ where: { userId, status: "COMPLETED" } }),
    prisma.smmOrder.count({ where: { userId, status: { in: ["PENDING", "PROCESSING"] } } }),
    prisma.digitalAccount.count({ where: { buyerId: userId } }),
    prisma.smmOrder.findMany({
      where: { userId },
      include: { service: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.walletTransaction.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const stats = [
    {
      name: "Wallet Balance",
      value: `₦${user.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      icon: <Wallet className="h-6 w-6 text-brand-emerald" />,
      link: "/dashboard/wallet",
      linkText: "Fund wallet",
      bg: "bg-brand-emerald/5 border-brand-emerald/10",
    },
    {
      name: "Total SMM Orders",
      value: totalOrders,
      icon: <ShoppingCart className="h-6 w-6 text-sky-400" />,
      link: "/dashboard/orders",
      linkText: "Place new order",
      bg: "bg-sky-500/5 border-sky-500/10",
    },
    {
      name: "Completed Orders",
      value: completedOrders,
      icon: <CheckCircle className="h-6 w-6 text-emerald-400" />,
      link: "/dashboard/orders",
      linkText: "View order logs",
      bg: "bg-emerald-500/5 border-emerald-500/10",
    },
    {
      name: "Pending / Processing",
      value: pendingOrders,
      icon: <Clock className="h-6 w-6 text-amber-400" />,
      link: "/dashboard/orders",
      linkText: "Track progress",
      bg: "bg-amber-500/5 border-amber-500/10",
    },
    {
      name: "Account Purchases",
      value: accountPurchases,
      icon: <ShoppingBag className="h-6 w-6 text-purple-400" />,
      link: "/dashboard/marketplace",
      linkText: "Browse inventory",
      bg: "bg-purple-500/5 border-purple-500/10",
    },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Header Banner */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Dashboard Overview</h1>
        <p className="text-slate-400 text-sm">
          Welcome back, <span className="text-white font-semibold">{user.name}</span>. Manage your social growth activities here.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`border rounded-xl p-5 flex flex-col justify-between hover:border-white/10 transition-all bg-brand-navy-light ${stat.bg}`}
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {stat.name}
                </span>
                {stat.icon}
              </div>
              <p className="text-2xl font-black text-white">{stat.value}</p>
            </div>
            <div className="border-t border-white/5 mt-4 pt-3">
              <Link
                href={stat.link}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-emerald hover:text-white transition-colors group"
              >
                <span>{stat.linkText}</span>
                <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Tables Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent SMM Orders */}
        <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-brand-emerald" />
              <span>Recent SMM Orders</span>
            </h3>
            <Link
              href="/dashboard/orders"
              className="text-xs font-bold text-slate-400 hover:text-brand-emerald transition-colors"
            >
              See All
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No orders placed yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-slate-500 border-b border-white/5">
                    <th className="py-2.5 font-semibold">Service</th>
                    <th className="py-2.5 font-semibold">Quantity</th>
                    <th className="py-2.5 font-semibold">Cost</th>
                    <th className="py-2.5 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 font-medium max-w-[180px] truncate" title={order.service.name}>
                        {order.service.name}
                      </td>
                      <td className="py-3 font-mono">{order.quantity.toLocaleString()}</td>
                      <td className="py-3 font-bold text-white">₦{order.amount.toLocaleString()}</td>
                      <td className="py-3 text-right">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-semibold ${
                            order.status === "COMPLETED"
                              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                              : order.status === "PENDING" || order.status === "PROCESSING"
                              ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                              : "bg-red-500/10 text-red-400 border border-red-500/20"
                          }`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent Wallet Transactions */}
        <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <History size={18} className="text-brand-emerald" />
              <span>Recent Transactions</span>
            </h3>
            <Link
              href="/dashboard/wallet"
              className="text-xs font-bold text-slate-400 hover:text-brand-emerald transition-colors"
            >
              See All
            </Link>
          </div>

          {recentTransactions.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No transactions recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-slate-500 border-b border-white/5">
                    <th className="py-2.5 font-semibold">Description</th>
                    <th className="py-2.5 font-semibold">Date</th>
                    <th className="py-2.5 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {recentTransactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3">
                        <div className="space-y-0.5">
                          <p className="font-medium text-slate-200">{tx.description}</p>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{tx.type}</p>
                        </div>
                      </td>
                      <td className="py-3 text-slate-400">
                        {new Date(tx.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                      </td>
                      <td
                        className={`py-3 text-right font-extrabold ${
                          tx.amount >= 0 ? "text-brand-emerald" : "text-red-400"
                        }`}
                      >
                        {tx.amount >= 0 ? "+" : ""}
                        ₦{tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
