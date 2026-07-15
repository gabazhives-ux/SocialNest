import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Target, Shield, HeartHandshake, Sparkles } from "lucide-react";

export default function AboutPage() {
  const values = [
    {
      icon: <Target className="h-6 w-6 text-brand-emerald" />,
      title: "Our Mission",
      desc: "To democratize social media growth in Nigeria by providing the fastest, most affordable SMM services and vetted digital accounts on a single, secure panel.",
    },
    {
      icon: <Shield className="h-6 w-6 text-brand-emerald" />,
      title: "Unmatched Security",
      desc: "With manual admin-verified deposits and automated instant account deliveries, we protect every transaction and guarantee anti-reclaiming for all profile sales.",
    },
    {
      icon: <HeartHandshake className="h-6 w-6 text-brand-emerald" />,
      title: "Reseller First",
      desc: "Our platform is architected to empower social media managers. With custom price margins, API synchronization, and automated refills, we help your business scale.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 px-4 py-1.5 text-xs font-semibold text-brand-emerald">
                <Sparkles size={14} />
                <span>Learn About SocialNest</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Empowering Influencers & Resellers Across Nigeria
              </h1>
              <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
                SocialNest was founded with a clear goal: to build a reliable, high-speed bridge between premium SMM APIs and local social media marketers. We offer automated SMM reseller panels combined with a separate, secure marketplace for digital accounts.
              </p>
              <p className="text-slate-400 leading-relaxed text-sm">
                By partnering with Sizzle Social, we guarantee that all SMM API requests are dispatched instantly to high-retention servers. Simultaneously, we hold a high-quality inventory of pre-built, aged social media pages so you can skip the starting grind.
              </p>
            </div>
            
            <div className="flex justify-center">
              <div className="relative w-full max-w-md h-80 rounded-2xl overflow-hidden border border-white/5 bg-brand-navy-light p-8 flex flex-col justify-center space-y-6 shadow-xl">
                <div className="absolute top-4 right-4 text-brand-emerald/20 text-7xl font-extrabold pointer-events-none select-none">
                  2026
                </div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-emerald/10 text-brand-emerald">
                  <Users className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white">Who We Serve</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  We support digital agencies, individual SMM resellers, content creators, brand managers, and crypto start-ups looking to accelerate their growth parameters and footprint on social networks.
                </p>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Our Core Pillars</h2>
              <p className="text-slate-400">The values that define our service standard and operations.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((val, idx) => (
                <div key={idx} className="glass-panel rounded-xl p-8 space-y-4 hover:border-brand-emerald/20 transition-all">
                  <div className="h-12 w-12 rounded-lg bg-brand-emerald/10 flex items-center justify-center border border-brand-emerald/20">
                    {val.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">{val.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Support Highlight */}
          <div className="border border-white/5 bg-brand-navy-dark rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white">Need Personal Consultation?</h3>
            <p className="text-slate-300 text-sm max-w-lg mx-auto">
              Our support team is available via email or direct WhatsApp chat to resolve any order questions, custom API needs, or bulk account sales.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="mailto:Oduolakehinde645@gmail.com"
                className="rounded-lg bg-white/5 border border-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Send Email
              </a>
              <a
                href="tel:+2349135329499"
                className="rounded-lg bg-brand-emerald px-5 py-2.5 text-sm font-bold text-brand-navy-dark hover:bg-brand-emerald-hover transition-colors"
              >
                Call / WhatsApp
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
