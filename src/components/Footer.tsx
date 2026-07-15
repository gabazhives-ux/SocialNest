import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-brand-navy-dark pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-lg border border-brand-emerald/30 bg-brand-navy-light p-1">
                <Image
                  src="/img/Logo.jpeg"
                  alt="SocialNest Logo"
                  fill
                  className="object-cover rounded"
                />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Social<span className="text-brand-emerald">Nest</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              SocialNest is Nigeria's premium automated SMM reseller panel and secure digital accounts marketplace. High speed, low prices, 100% reliable.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  SMM Services
                </Link>
              </li>
              <li>
                <Link href="/marketplace" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  Account Store
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  Frequently Asked FAQs
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* SMM Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Our Networks
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services?category=instagram" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  Instagram Growth
                </Link>
              </li>
              <li>
                <Link href="/services?category=tiktok" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  TikTok Optimization
                </Link>
              </li>
              <li>
                <Link href="/services?category=youtube" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  YouTube Subscribers
                </Link>
              </li>
              <li>
                <Link href="/services?category=twitter" className="text-sm text-slate-400 hover:text-brand-emerald transition-colors">
                  Twitter/X Engagement
                </Link>
              </li>
            </ul>
          </div>

          {/* Support / Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Customer Support
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 uppercase">Call or WhatsApp</p>
                  <a href="tel:+2349135329499" className="text-sm text-slate-300 hover:text-brand-emerald transition-colors font-medium">
                    +234 913 532 9499
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-brand-emerald shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500 uppercase">Email Support</p>
                  <a href="mailto:Oduolakehinde645@gmail.com" className="text-sm text-slate-300 hover:text-brand-emerald transition-colors font-medium break-all">
                    Oduolakehinde645@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} SocialNest SMM Platform. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <Link href="/faq" className="hover:text-slate-400">FAQ</Link>
            <Link href="/about" className="hover:text-slate-400">About</Link>
            <Link href="/contact" className="hover:text-slate-400">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
