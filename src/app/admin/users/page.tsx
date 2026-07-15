import { prisma } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminUsersClient from "@/components/AdminUsersClient";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const user = await getSessionUser();
  if (!user) redirect("/login");

  // Fetch all registered user accounts
  const users = await prisma.user.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-8 animate-slide-up">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">User Accounts Administrator</h1>
        <p className="text-slate-400 text-sm">
          Audit client registrations, check wallet balances, and manage account authorization status parameters (block/unblock).
        </p>
      </div>

      <AdminUsersClient 
        users={users.map(u => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.role,
          walletBalance: u.walletBalance,
          status: u.status,
          createdAt: u.createdAt,
        }))} 
        currentUserId={user.id} 
      />
    </div>
  );
}
