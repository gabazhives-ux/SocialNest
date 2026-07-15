import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import SmmOrdersClient from "@/components/SmmOrdersClient";

export const dynamic = "force-dynamic";

export default async function DashboardOrdersPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  // Fetch active SMM services for selection dropdown
  const services = await prisma.smmService.findMany({
    where: { status: "ACTIVE" },
    select: {
      id: true,
      sizzleServiceId: true,
      name: true,
      category: true,
      description: true,
      sellingPrice: true,
      minQuantity: true,
      maxQuantity: true,
    },
    orderBy: [
      { category: "asc" },
      { sizzleServiceId: "asc" },
    ],
  });

  // Fetch previous orders placed by the user
  const orders = await prisma.smmOrder.findMany({
    where: { userId: user.id },
    include: {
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
    <SmmOrdersClient 
      services={services} 
      orders={orders.map(o => ({
        id: o.id,
        providerOrderId: o.providerOrderId,
        link: o.link,
        quantity: o.quantity,
        amount: o.amount,
        status: o.status,
        createdAt: o.createdAt,
        service: o.service,
      }))} 
    />
  );
}
