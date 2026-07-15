import { prisma } from "@/lib/db";
import AdminMarketplaceClient from "@/components/AdminMarketplaceClient";

export const dynamic = "force-dynamic";

export default async function AdminMarketplacePage() {
  // Query all accounts in stock, including buyer profile information if sold
  const accounts = await prisma.digitalAccount.findMany({
    include: {
      buyer: {
        select: {
          name: true,
          email: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Digital Account Inventory Manager</h1>
        <p className="text-slate-400 text-sm">
          Load new pre-registered digital accounts (Instagram, TikTok, YouTube, Twitter), view stock delivery statuses, and audit sales logs.
        </p>
      </div>

      <AdminMarketplaceClient 
        accounts={accounts.map(acc => ({
          id: acc.id,
          platform: acc.platform,
          accountType: acc.accountType,
          description: acc.description,
          price: acc.price,
          credentials: acc.credentials,
          status: acc.status,
          createdAt: acc.createdAt,
          buyer: acc.buyer,
        }))} 
      />
    </div>
  );
}
