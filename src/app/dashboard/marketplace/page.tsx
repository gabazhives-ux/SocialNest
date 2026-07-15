import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import DashboardMarketplaceClient from "@/components/DashboardMarketplaceClient";

export const dynamic = "force-dynamic";

export default async function DashboardMarketplacePage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  // Fetch available accounts in stock
  const available = await prisma.digitalAccount.findMany({
    where: {
      status: "AVAILABLE",
    },
    select: {
      id: true,
      platform: true,
      accountType: true,
      description: true,
      price: true,
      status: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Fetch accounts purchased by this user
  const purchased = await prisma.digitalAccount.findMany({
    where: {
      buyerId: user.id,
      status: "SOLD",
    },
    select: {
      id: true,
      platform: true,
      accountType: true,
      description: true,
      price: true,
      status: true,
      credentials: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <DashboardMarketplaceClient 
      available={available} 
      purchased={purchased} 
    />
  );
}
