"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Wallet, 
  ShoppingBag, 
  User, 
  LogOut, 
  Menu, 
  X, 
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { logoutAction } from "@/app/actions/auth";

interface DashboardLayoutClientProps {
  user: {
    name: string;
    email: string;
    role: string;
    walletBalance: number;
  };
  children: React.ReactNode;
}

export default function DashboardLayoutClient({ user, children }: DashboardLayoutClientProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { name: "Overview", href: "/dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Order SMM Services", href: "/dashboard/orders", icon: <ShoppingCart size={18} /> },
    { name: "Fund Wallet", href: "/dashboard/wallet", icon: <Wallet size={18} /> },
    { name: "Account Store", href: "/dashboard/marketplace", icon: <ShoppingBag size={18} /> },
    { name: "My Profile", href: "/dashboard/profile", icon: <User size={18} /> },
  ];

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
      router.push("/login");
      router.refresh();
    });
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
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
          <div className="text-xs bg-brand-emerald/10 border border-brand-emerald/20 rounded px-2.5 py-1 text-brand-emerald font-bold">
            ₦{user.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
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
              <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-brand-emerald/30 bg-brand-navy-light p-1">
                <Image src="/img/Logo.jpeg" alt="SocialNest Logo" fill className="object-cover rounded" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-brand-emerald transition-colors">
                Social<span className="text-brand-emerald">Nest</span>
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden p-1 text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* User Profile Card */}
          <div className="bg-brand-navy border border-white/5 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-brand-emerald/15 border border-brand-emerald/30 flex items-center justify-center text-brand-emerald text-sm font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{user.name}</p>
                <p className="text-xs text-slate-400 truncate">{user.email}</p>
              </div>
            </div>
            
            {/* Wallet Balance widget */}
            <div className="border-t border-white/5 pt-3 flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Wallet Balance</p>
                <p className="text-sm font-extrabold text-brand-emerald">
                  ₦{user.walletBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <Link
                href="/dashboard/wallet"
                onClick={() => setSidebarOpen(false)}
                className="rounded-md bg-brand-emerald/10 border border-brand-emerald/20 hover:bg-brand-emerald hover:text-brand-navy-dark p-1.5 text-brand-emerald transition-all"
              >
                <Wallet size={14} />
              </Link>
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
                    ? "bg-brand-emerald text-brand-navy-dark shadow-md shadow-brand-emerald-glow"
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
                    isActive(item.href) ? "text-brand-navy-dark" : "text-brand-emerald"
                  }`} 
                />
              </Link>
            ))}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="space-y-4 pt-6 border-t border-white/5">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
          >
            <ExternalLink size={14} />
            <span>Go to Landing Page</span>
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
