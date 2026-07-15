import { prisma } from "@/lib/db";
import AdminOrdersClient from "@/components/AdminOrdersClient";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  // Query all system SMM orders with client profile and service details
  const orders = await prisma.smmOrder.findMany({
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
      service: {
        select: {
          name: true,
          sizzleServiceId: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">SMM Orders Tracker</h1>
        <p className="text-slate-400 text-sm">
          Monitor all SMM order submissions, review target URLs, verify API delivery status, and trigger refunds for failed requests.
        </p>
      </div>

      <AdminOrdersClient 
        orders={orders.map(o => ({
          id: o.id,
          providerOrderId: o.providerOrderId,
          link: o.link,
          quantity: o.quantity,
          amount: o.amount,
          status: o.status,
          createdAt: o.createdAt,
          service: o.service,
          user: o.user,
        }))} 
      />
    </div>
  );
}
