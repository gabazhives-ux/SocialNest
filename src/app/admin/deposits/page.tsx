import { prisma } from "@/lib/db";
import AdminDepositsClient from "@/components/AdminDepositsClient";

export const dynamic = "force-dynamic";

export default async function AdminDepositsPage() {
  // Query pending user deposits requiring proof screenshot reviews
  const pending = await prisma.deposit.findMany({
    where: { status: "PENDING" },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  // Query resolved deposits for audit trailing
  const resolved = await prisma.deposit.findMany({
    where: {
      status: {
        in: ["APPROVED", "REJECTED"],
      },
    },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 30, // Limit resolution view audit history size
  });

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Manual Deposit Processor</h1>
        <p className="text-slate-400 text-sm">
          Review uploaded bank transfer screenshots, compare transaction references, and approve wallet funding credits.
        </p>
      </div>

      <AdminDepositsClient 
        pending={pending} 
        resolved={resolved} 
      />
    </div>
  );
}
