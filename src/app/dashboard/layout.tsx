import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import DashboardLayoutClient from "@/components/DashboardLayoutClient";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  // Guard: if no active session, redirect to login
  if (!user) {
    redirect("/login");
  }

  // Sanitize user object for client consumption
  const sanitizedUser = {
    name: user.name,
    email: user.email,
    role: user.role,
    walletBalance: user.walletBalance,
  };

  return (
    <DashboardLayoutClient user={sanitizedUser}>
      {children}
    </DashboardLayoutClient>
  );
}
