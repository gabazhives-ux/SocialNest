import { prisma } from "@/lib/db";
import { SizzleApi } from "@/lib/sizzle";
import AdminServicesClient from "@/components/AdminServicesClient";

export const dynamic = "force-dynamic";

export default async function AdminServicesPage() {
  // Query Sizzle Social SMM API provider wallet balance
  const balanceRes = await SizzleApi.getBalance();
  const sizzleBalance = Number(balanceRes.balance ?? 0);

  // Query all local services in the database
  const services = await prisma.smmService.findMany({
    orderBy: [
      { category: "asc" },
      { sizzleServiceId: "asc" },
    ],
  });

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">SMM Service Sync Manager</h1>
        <p className="text-slate-400 text-sm">
          Download services from the Sizzle API, adjust customer retail selling prices, and enable/disable specific packages.
        </p>
      </div>

      <AdminServicesClient
        services={services.map(s => ({
          id: s.id,
          sizzleServiceId: s.sizzleServiceId,
          name: s.name,
          category: s.category,
          minQuantity: s.minQuantity,
          maxQuantity: s.maxQuantity,
          providerPrice: s.providerPrice,
          sellingPrice: s.sellingPrice,
          status: s.status,
        }))}
        sizzleBalance={sizzleBalance}
      />
    </div>
  );
}
