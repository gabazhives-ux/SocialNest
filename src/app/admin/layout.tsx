import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import AdminLayoutClient from "@/components/AdminLayoutClient";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getSessionUser();

  // Guard: Admin authorization check
  if (!user || user.role !== "ADMIN") {
    redirect("/login");
  }

  const sanitizedUser = {
    name: user.name,
    email: user.email,
  };

  return (
    <AdminLayoutClient user={sanitizedUser}>
      {children}
    </AdminLayoutClient>
  );
}
