import { prisma } from "@/lib/db";
import Link from "next/link";
import { 
  Users, 
  Wallet, 
  ShoppingCart, 
  Layers, 
  Clock, 
  ArrowRight,
  TrendingUp,
  History,
  AlertCircle
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  // Query all statistics in parallel
  const [
    totalUsers,
    pendingDepositsCount,
    approvedDepositsSum,
    totalSmmOrders,
    accountsAvailable,
    accountsSold,
    totalWalletLiability,
    recentPendingDeposits,
    recentOrders
  ] = await Promise.all([
    prisma.user.count(),
    prisma.deposit.count({ where: { status: "PENDING" } }),
    prisma.deposit.aggregate({
      _sum: { amount: true },
      where: { status: "APPROVED" },
    }),
    prisma.smmOrder.count(),
    prisma.digitalAccount.count({ where: { status: "AVAILABLE" } }),
    prisma.digitalAccount.count({ where: { status: "SOLD" } }),
    prisma.user.aggregate({
      _sum: { walletBalance: true },
    }),
    prisma.deposit.findMany({
      where: { status: "PENDING" },
      include: { user: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.smmOrder.findMany({
      include: { user: true, service: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const grossRevenue = approvedDepositsSum._sum.amount || 0;
  const userFundsInCirculation = totalWalletLiability._sum.walletBalance || 0;

  const cards = [
    {
      name: "Gross Revenue",
      value: `₦${grossRevenue.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      desc: "Sum of approved deposits",
      icon: <Wallet className="h-6 w-6 text-emerald-400" />,
      bg: "bg-emerald-500/5 border-emerald-500/10",
    },
    {
      name: "Pending Deposits",
      value: pendingDepositsCount,
      desc: "Requires manual review",
      icon: <Clock className="h-6 w-6 text-amber-400" />,
      bg: "bg-amber-500/5 border-amber-500/10",
    },
    {
      name: "Total Users",
      value: totalUsers,
      desc: "Registered accounts",
      icon: <Users className="h-6 w-6 text-sky-400" />,
      bg: "bg-sky-500/5 border-sky-500/10",
    },
    {
      name: "Total SMM Orders",
      value: totalSmmOrders,
      desc: "Placed through Sizzle API",
      icon: <ShoppingCart className="h-6 w-6 text-purple-400" />,
      bg: "bg-purple-500/5 border-purple-500/10",
    },
    {
      name: "Circulating Balance",
      value: `₦${userFundsInCirculation.toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      desc: "Total client liabilities",
      icon: <TrendingUp className="h-6 w-6 text-pink-400" />,
      bg: "bg-pink-500/5 border-pink-500/10",
    },
  ];

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">System Administration</h1>
        <p className="text-slate-400 text-sm">
          Platform-wide activity metric parameters, payment approvals, and order tracking logs.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`border rounded-xl p-5 flex flex-col justify-between hover:border-white/10 transition-all bg-brand-navy-light ${card.bg}`}
          >
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  {card.name}
                </span>
                {card.icon}
              </div>
              <p className="text-2xl font-black text-white">{card.value}</p>
            </div>
            <div className="border-t border-white/5 mt-4 pt-2 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
              {card.desc}
            </div>
          </div>
        ))}
      </div>

      {/* Grid: Pending Deposits and Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Pending Deposit Requests */}
        <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <AlertCircle size={18} className="text-amber-400" />
              <span>Pending Deposits Approval</span>
            </h3>
            <Link
              href="/admin/deposits"
              className="text-xs font-bold text-slate-400 hover:text-brand-emerald transition-colors"
            >
              Process All ({pendingDepositsCount})
            </Link>
          </div>

          {recentPendingDeposits.length === 0 ? (
            <div className="text-center py-12 text-slate-500 text-xs">
              No pending deposits require verification.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="text-slate-500 border-b border-white/5">
                    <th className="py-2.5 font-semibold">User</th>
                    <th className="py-2.5 font-semibold">Amount</th>
                    <th className="py-2.5 font-semibold">Tx Reference</th>
                    <th className="py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {recentPendingDeposits.map((dep) => (
                    <tr key={dep.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3">
                        <p className="font-semibold text-white">{dep.user.name}</p>
                        <p className="text-[10px] text-slate-500 truncate max-w-[120px]">{dep.user.email}</p>
                      </td>
                      <td className="py-3 font-bold text-brand-emerald">
                        ₦{dep.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 font-mono text-slate-400">{dep.transactionId}</td>
                      <td className="py-3 text-right">
                        <Link
                          href={`/admin/deposits?verifyId=${dep.id}`}
                          className="inline-block rounded bg-brand-emerald/10 border border-brand-emerald/20 px-2.5 py-1 text-[10px] font-bold text-brand-emerald hover:bg-brand-emerald hover:text-brand-navy-dark transition-all"
                        >
                          Verify
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent System SMM Orders */}
        <div className="bg-brand-navy-light border border-white/5 rounded-2xl p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <History size={18} className="text-brand-emerald" />
              <span>Recent System SMM Orders</span>
            </h3>
            <Link
              href="/admin/orders"
              className="text-xs font-bold text-slate-400 hover:text-brand-emerald transition-colors"
            >
              Track All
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
                    <th className="py-2.5 font-semibold">Client</th>
                    <th className="py-2.5 font-semibold">Service</th>
                    <th className="py-2.5 font-semibold">Cost</th>
                    <th className="py-2.5 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-slate-300">
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3">
                        <p className="font-semibold text-white">{order.user.name}</p>
                        <p className="text-[10px] text-slate-500">{order.user.email}</p>
                      </td>
                      <td className="py-3 max-w-[150px] truncate" title={order.service.name}>
                        {order.service.name}
                      </td>
                      <td className="py-3 font-bold">₦{order.amount.toLocaleString()}</td>
                      <td className="py-3 text-right">
                        <span
                          className={`inline-block rounded px-2 py-0.5 font-semibold text-[10px] uppercase ${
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

      </div>
    </div>
  );
}
