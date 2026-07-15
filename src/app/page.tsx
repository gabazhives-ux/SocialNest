import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  Layers, 
  ShoppingCart, 
  ArrowRight,
  Flame,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36 bg-gradient-to-b from-brand-navy via-brand-navy to-brand-navy-dark">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-emerald/10 rounded-full blur-[120px] pointer-events-none pulse-glow"></div>
        <div className="absolute top-0 right-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left animate-slide-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-emerald/20 bg-brand-emerald/5 px-4 py-1.5 text-xs font-semibold text-brand-emerald">
                <Sparkles size={14} className="text-brand-emerald" />
                <span>Nigeria's #1 Social Media Growth Platform</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                Scale Your Social Presence <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-emerald to-emerald-400">Instantly</span>
              </h1>
              
              <p className="text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Supercharge your social networks with high-speed automated services. Purchase followers, likes, views, or buy premium aged social media accounts from our stock inventory.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-emerald px-8 py-4 text-base font-bold text-brand-navy-dark shadow-lg shadow-brand-emerald-glow hover:bg-brand-emerald-hover transition-all transform hover:-translate-y-0.5"
                >
                  <span>Get Started Now</span>
                  <ArrowRight size={18} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-8 py-4 text-base font-bold text-white hover:bg-white/10 hover:border-white/20 transition-all transform hover:-translate-y-0.5"
                >
                  <span>View Services</span>
                </Link>
              </div>

              {/* Badges */}
              <div className="grid grid-cols-3 gap-4 pt-6 max-w-md mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-brand-emerald shrink-0" />
                  <span className="text-xs font-semibold text-slate-400">Instant Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-brand-emerald shrink-0" />
                  <span className="text-xs font-semibold text-slate-400">Secure Payments</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span className="text-xs font-semibold text-slate-400">24/7 Reseller Support</span>
                </div>
              </div>
            </div>

            {/* Graphics / Logo Display Column */}
            <div className="lg:col-span-5 flex justify-center animate-slide-up" style={{ animationDelay: "150ms" }}>
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden glass-panel-glow p-3">
                <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/5 bg-brand-navy-dark">
                  <Image
                    src="/img/Logo.jpeg"
                    alt="SocialNest Visual Branding Logo"
                    fill
                    className="object-cover scale-105 hover:scale-100 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="text-sm font-semibold text-brand-emerald uppercase tracking-wider mb-1">
                      Premium Quality
                    </p>
                    <h3 className="text-xl font-bold text-white">
                      The Reseller Panel You Can Trust
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="bg-brand-navy-dark py-12 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-emerald">₦0.00+</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Starting Price per 1K</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-white">100%</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Automated API Setup</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-emerald">10s</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Order Start Time</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-extrabold text-white">4,000+</p>
              <p className="text-xs sm:text-sm text-slate-400 font-medium mt-1">Aged Accounts in Stock</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Offerings */}
      <section className="py-24 bg-brand-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Double-Channel Marketplace Ecosystem
            </h2>
            <p className="text-slate-400 leading-relaxed">
              We offer two distinct ways to grow your brand: instant automated engagement services and verified digital accounts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SMM Panel Feature */}
            <div className="glass-panel rounded-2xl p-8 space-y-6 hover:border-brand-emerald/30 hover:shadow-lg hover:shadow-brand-emerald-glow/5 transition-all">
              <div className="h-12 w-12 rounded-xl bg-brand-emerald/10 border border-brand-emerald/30 flex items-center justify-center text-brand-emerald">
                <TrendingUp size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">1. Automated SMM Panel Services</h3>
              <p className="text-slate-300 leading-relaxed">
                Connect directly to our API platform powered by Sizzle Social. Purchase followers, likes, comments, and views. Simply choose your service, enter the link, set your quantity, and watch the numbers rise.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span>Real-time Sizzle API integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span>Custom profit margin controls for resellers</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span>Automatic refills for dropped services</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald hover:text-white transition-colors group"
                >
                  <span>Explore SMM Services</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Account Store Feature */}
            <div className="glass-panel rounded-2xl p-8 space-y-6 hover:border-brand-emerald/30 hover:shadow-lg hover:shadow-brand-emerald-glow/5 transition-all">
              <div className="h-12 w-12 rounded-xl bg-brand-emerald/10 border border-brand-emerald/30 flex items-center justify-center text-brand-emerald">
                <ShoppingCart size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white">2. Digital Account Marketplace</h3>
              <p className="text-slate-300 leading-relaxed">
                Skip the grind of building pages from scratch. Buy verified, aged, or organic social media accounts (Instagram, TikTok, YouTube, Twitter) from our vetted stock inventory. Instant automated credentials delivery.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span>100% verified credentials with recovery links</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span>Instant delivery directly in your dashboard</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />
                  <span>Secure checkout using your wallet balance</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/marketplace"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-emerald hover:text-white transition-colors group"
                >
                  <span>Browse Account Catalog</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Network Categories Section */}
      <section className="py-20 bg-brand-navy-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Supported Social Platforms</h2>
            <p className="text-slate-400">We offer specialized services optimized for every major channel.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Instagram */}
            <div className="border border-white/5 bg-brand-navy rounded-xl p-6 hover:border-brand-emerald/20 transition-all">
              <h4 className="text-lg font-bold text-white mb-2">Instagram</h4>
              <p className="text-xs text-slate-400 mb-4">Quality interaction and followers</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">• Organic Followers</li>
                <li className="flex items-center gap-2">• Direct Profile Likes</li>
                <li className="flex items-center gap-2">• Video & Reels Views</li>
                <li className="flex items-center gap-2">• Custom Comments</li>
              </ul>
            </div>

            {/* TikTok */}
            <div className="border border-white/5 bg-brand-navy rounded-xl p-6 hover:border-brand-emerald/20 transition-all">
              <h4 className="text-lg font-bold text-white mb-2">TikTok</h4>
              <p className="text-xs text-slate-400 mb-4">Viral acceleration tools</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">• Real Active Followers</li>
                <li className="flex items-center gap-2">• Fast Engagement Likes</li>
                <li className="flex items-center gap-2">• High-Retention Views</li>
              </ul>
            </div>

            {/* YouTube */}
            <div className="border border-white/5 bg-brand-navy rounded-xl p-6 hover:border-brand-emerald/20 transition-all">
              <h4 className="text-lg font-bold text-white mb-2">YouTube</h4>
              <p className="text-xs text-slate-400 mb-4">Monetization target drivers</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">• Safe Subscribers</li>
                <li className="flex items-center gap-2">• Watch Hours Packs</li>
                <li className="flex items-center gap-2">• Targeted video Likes</li>
              </ul>
            </div>

            {/* Twitter */}
            <div className="border border-white/5 bg-brand-navy rounded-xl p-6 hover:border-brand-emerald/20 transition-all">
              <h4 className="text-lg font-bold text-white mb-2">Twitter / X</h4>
              <p className="text-xs text-slate-400 mb-4">Influencer boost packages</p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">• Real Profile Followers</li>
                <li className="flex items-center gap-2">• Premium Tweet Likes</li>
                <li className="flex items-center gap-2">• Post Retweets</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Wallet Funding Overview */}
      <section className="py-24 bg-brand-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-emerald/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
                  Quick Payment Options
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                  Fund Your Wallet via Manual Bank Transfer
                </h2>
                <p className="text-slate-300 leading-relaxed">
                  We offer a flexible manual funding method using bank transfer to our designated OPay account. Once you transfer the funds, simply upload your screenshot receipt and transaction ID from the dashboard, and our admins will credit your wallet instantly.
                </p>
                <div className="flex gap-4 items-center">
                  <div className="bg-brand-navy-light border border-white/5 rounded-lg px-4 py-3">
                    <p className="text-xs text-slate-500">Bank Name</p>
                    <p className="text-sm font-semibold text-white">OPay</p>
                  </div>
                  <div className="bg-brand-navy-light border border-white/5 rounded-lg px-4 py-3">
                    <p className="text-xs text-slate-500">Account Number</p>
                    <p className="text-sm font-semibold text-brand-emerald">9135329499</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:pl-6 border-t lg:border-t-0 lg:border-l border-white/5 pt-8 lg:pt-0">
                <h4 className="text-lg font-bold text-white">4-Step Deposit Flow</h4>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 text-xs font-bold text-brand-emerald flex items-center justify-center shrink-0">1</div>
                    <p className="text-sm text-slate-300">Click "Fund Wallet" on your customer dashboard.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 text-xs font-bold text-brand-emerald flex items-center justify-center shrink-0">2</div>
                    <p className="text-sm text-slate-300">Copy the OPay account details and make your bank transfer.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 text-xs font-bold text-brand-emerald flex items-center justify-center shrink-0">3</div>
                    <p className="text-sm text-slate-300">Submit the transfer amount, transaction ID, and upload receipt screenshot.</p>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-7 w-7 rounded-full bg-brand-emerald/10 border border-brand-emerald/30 text-xs font-bold text-brand-emerald flex items-center justify-center shrink-0">4</div>
                    <p className="text-sm text-slate-300">Admin reviews and approves. Your balance is updated immediately!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-navy-dark text-center relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-brand-emerald/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Take Your Brand to the Next Level?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto">
            Join thousands of resellers, businesses, and influencers who trust SocialNest for automated social media growth services.
          </p>
          <div className="pt-2">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-emerald px-10 py-4 text-base font-bold text-brand-navy-dark shadow-lg shadow-brand-emerald-glow hover:bg-brand-emerald-hover transition-all transform hover:-translate-y-0.5"
            >
              <span>Create Free Account</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
