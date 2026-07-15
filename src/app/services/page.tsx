import { prisma } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesClient from "@/components/ServicesClient";
import { Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  // Fetch services from Database (reseller panel prices)
  const services = await prisma.smmService.findMany({
    where: {
      status: "ACTIVE",
    },
    select: {
      id: true,
      sizzleServiceId: true,
      name: true,
      category: true,
      sellingPrice: true,
      minQuantity: true,
      maxQuantity: true,
      description: true,
    },
    orderBy: [
      { category: "asc" },
      { sizzleServiceId: "asc" },
    ],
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
              <span>Real-Time Pricing & Rates</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              SMM Services Catalog
            </h1>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Explore our wide range of social media optimization packages. Prices are listed in NGN (₦) per 1,000 units. Enter your target link on the order form to proceed.
            </p>
          </div>

          {/* Interactive table grid */}
          <ServicesClient initialServices={services} />
        </div>
      </main>

      <Footer />
    </>
  );
}
