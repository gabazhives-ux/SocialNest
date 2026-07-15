"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X, LayoutDashboard, LogIn, UserPlus } from "lucide-react";

interface NavbarClientProps {
  user: {
    name: string;
    role: string;
  } | null;
}

export default function NavbarClient({ user }: NavbarClientProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Account Store", href: "/marketplace" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-brand-navy/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-brand-emerald/30 bg-brand-navy-light p-1">
                <Image
                  src="/img/Logo.jpeg"
                  alt="SocialNest Logo"
                  fill
                  className="object-cover rounded"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-brand-emerald transition-colors">
                Social<span className="text-brand-emerald">Nest</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:block">
            <div className="flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-brand-emerald ${
                    isActive(link.href) ? "text-brand-emerald" : "text-slate-300"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Call to Actions / Dashboard Link */}
          <div className="hidden md:block">
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  className="flex items-center gap-2 rounded-lg bg-brand-emerald px-5 py-2.5 text-sm font-semibold text-brand-navy-dark shadow-md shadow-brand-emerald-glow hover:bg-brand-emerald-hover transition-all transform hover:-translate-y-0.5"
                >
                  <LayoutDashboard size={16} />
                  <span>{user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}</span>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  href="/login"
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
                >
                  <LogIn size={16} />
                  <span>Login</span>
                </Link>
                <Link
                  href="/register"
                  className="flex items-center gap-1.5 rounded-lg border border-brand-emerald/30 bg-brand-emerald/10 px-5 py-2.5 text-sm font-semibold text-brand-emerald hover:bg-brand-emerald hover:text-brand-navy-dark transition-all transform hover:-translate-y-0.5"
                >
                  <UserPlus size={16} />
                  <span>Register</span>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center rounded-md p-2.5 text-slate-400 hover:bg-white/5 hover:text-white focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-white/5 bg-brand-navy" id="mobile-menu">
          <div className="space-y-1 px-2 pb-4 pt-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-3 py-2 text-base font-medium ${
                  isActive(link.href)
                    ? "bg-brand-emerald/15 text-brand-emerald"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Mobile Auth Buttons */}
            <div className="border-t border-white/5 mt-4 pt-4 px-3">
              {user ? (
                <Link
                  href={user.role === "ADMIN" ? "/admin" : "/dashboard"}
                  onClick={() => setIsOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3 text-base font-semibold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
                >
                  <LayoutDashboard size={18} />
                  <span>{user.role === "ADMIN" ? "Admin Panel" : "Dashboard"}</span>
                </Link>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 py-3 text-base font-semibold text-slate-200 hover:bg-white/5 transition-colors"
                  >
                    <LogIn size={18} />
                    <span>Login</span>
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-emerald py-3 text-base font-semibold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
                  >
                    <UserPlus size={18} />
                    <span>Register</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
