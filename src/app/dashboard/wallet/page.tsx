import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import WalletClient from "@/components/WalletClient";

export const dynamic = "force-dynamic";

export default async function DashboardWalletPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  // Fetch deposits history for this user
  const deposits = await prisma.deposit.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  // Fetch full wallet transaction history (credits/debits)
  const transactions = await prisma.walletTransaction.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Wallet & Deposits</h1>
        <p className="text-slate-400 text-sm">
          Fund your account wallet balance using manual OPay bank transfers and submit receipt proofs.
        </p>
      </div>

      <WalletClient 
        deposits={deposits} 
        transactions={transactions} 
      />
    </div>
  );
}
