"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { 
  ShieldAlert, 
  Settings, 
  Wallet, 
  Layers, 
  ShoppingCart, 
  Users, 
  LogOut, 
  Menu, 
  X, 
  ExternalLink,
  ChevronRight,
  TrendingUp
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";

interface AdminLayoutClientProps {
  user: {
    name: string;
    email: string;
  };
  children: React.ReactNode;
}

export default function AdminLayoutClient({ user, children }: AdminLayoutClientProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Overview", href: "/admin", icon: <TrendingUp size={18} /> },
    { name: "Service Sync", href: "/admin/services", icon: <Settings size={18} /> },
    { name: "Deposit Approvals", href: "/admin/deposits", icon: <Wallet size={18} /> },
    { name: "SMM Order Tracker", href: "/admin/orders", icon: <ShoppingCart size={18} /> },
    { name: "Account Stock", href: "/admin/marketplace", icon: <Layers size={18} /> },
    { name: "User Accounts", href: "/admin/users", icon: <Users size={18} /> },
  ];

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
      router.push("/login");
      router.refresh();
    });
  };

  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === "/admin";
    }
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col md:flex-row text-slate-100">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between h-16 px-4 bg-brand-navy-dark border-b border-white/5 sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-8 w-8 overflow-hidden rounded bg-brand-navy-light">
            <Image src="/img/Logo.jpeg" alt="Logo" fill className="object-cover" />
          </div>
          <span className="text-sm font-bold text-white">Social<span className="text-brand-emerald">Nest</span></span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="text-[10px] bg-red-500/10 border border-red-500/20 text-red-400 font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider">
            Admin
          </span>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 rounded text-slate-400 hover:text-white"
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-navy-dark border-r border-white/5 flex flex-col justify-between p-6 transform transition-transform duration-300 md:translate-x-0 md:static md:h-screen ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="space-y-8">
          {/* Logo and Brand */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-red-500/30 bg-brand-navy-light p-1">
                <Image src="/img/Logo.jpeg" alt="SocialNest Logo" fill className="object-cover rounded" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-red-400 transition-colors">
                Social<span className="text-red-400">Panel</span>
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1 text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Admin Tag */}
          <div className="bg-red-500/5 border border-red-500/10 rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold text-xs uppercase tracking-wider">
              <ShieldAlert size={14} />
              <span>Administrator Mode</span>
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold text-white truncate">{user.name}</p>
              <p className="text-xs text-slate-400 truncate">{user.email}</p>
            </div>
          </div>

          {/* Nav Menu */}
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-all group ${
                  isActive(item.href)
                    ? "bg-red-500/15 text-red-400 border border-red-500/20"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="shrink-0">{item.icon}</span>
                  <span>{item.name}</span>
                </div>
                <ChevronRight 
                  size={14} 
                  className={`opacity-0 group-hover:opacity-100 transition-opacity ${
                    isActive(item.href) ? "text-red-400" : "text-red-400/60"
                  }`} 
                />
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="space-y-4 pt-6 border-t border-white/5">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-xs font-bold text-brand-emerald bg-brand-emerald/5 border border-brand-emerald/10 hover:bg-brand-emerald hover:text-brand-navy-dark transition-all"
          >
            <ExternalLink size={14} />
            <span>Go to Customer Panel</span>
          </Link>
          <button
            onClick={handleLogout}
            disabled={isPending}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-bold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <LogOut size={16} />
            <span>{isPending ? "Logging out..." : "Log Out"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto max-h-screen p-4 sm:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
