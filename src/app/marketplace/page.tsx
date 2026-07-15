import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MarketplaceClient from "@/components/MarketplaceClient";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function MarketplacePage() {
  // Fetch available accounts in stock
  const accounts = await prisma.digitalAccount.findMany({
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

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy-dark pt-12 pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 px-4 py-1.5 text-xs font-semibold text-brand-emerald">
              <Sparkles size={14} />
              <span>Verified Organic Inventory</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Social Accounts Marketplace
            </h1>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Purchase established social media channels with active follower bases or clean registration history. Delivery is instant and fully automated upon wallet balance deduction.
            </p>
          </div>

          {/* Interactive catalog grid */}
          <MarketplaceClient initialAccounts={accounts} />
        </div>
      </main>

      <Footer />
    </>
  );
}
